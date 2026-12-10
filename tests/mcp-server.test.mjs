import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import http from "node:http";
import { test } from "node:test";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { MashangRadarClient, RadarApiError } from "../dist/client.js";
import { createRadarMcpServer } from "../dist/index.js";

test("MashangRadarClient attaches X-Radar-Key header and formats 429 mini-program onboarding guidance", async () => {
  const calls = [];
  const mockFetch = async (url, init) => {
    calls.push({ url, headers: init?.headers });
    if (String(url).includes("limit-up")) {
      return new Response(
        JSON.stringify({
          code: 429,
          msg: "匿名体验额度已用完（每日 15 次）",
          data: null,
        }),
        { status: 429, headers: { "Content-Type": "application/json" } }
      );
    }
    return new Response(
      JSON.stringify({
        code: 0,
        msg: "success",
        data: {
          data: { shanghai: { value: 3420.15, changePercent: 1.18 } },
          meta: {
            source: "马上雷达 (Mashang Radar)",
            miniProgram: "微信搜索「马上雷达」小程序",
            tier: "FREE",
            dailyQuota: 300,
            dailyRemaining: 299,
            notice: "完整产业链图谱请打开小程序查看",
          },
        },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  };

  const client = new MashangRadarClient({
    baseUrl: "https://www.mashangoffer.com",
    apiKey: "msr_live_test_token_123",
    fetchImpl: mockFetch,
  });

  const envelope = await client.get("/a-share/overview");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://www.mashangoffer.com/api/open/v1/a-share/overview");
  assert.equal(calls[0].headers["X-Radar-Key"], "msr_live_test_token_123");
  assert.equal(envelope.meta.tier, "FREE");

  await assert.rejects(
    () => client.get("/a-share/limit-up"),
    (err) => {
      assert.ok(err instanceof RadarApiError);
      assert.equal(err.statusCode, 429);
      assert.match(err.message, /马上雷达/);
      assert.match(err.message, /MASHANG_RADAR_API_KEY/);
      return true;
    }
  );
});

test("MCP Server exposes all 8 tools and 3 workflow prompts and executes get_us_to_ashare_mapping", async () => {
  const mockClient = new MashangRadarClient({
    baseUrl: "https://www.mashangoffer.com",
    apiKey: "msr_live_demo",
    fetchImpl: async (url) =>
      new Response(
        JSON.stringify({
          code: 0,
          data: {
            data: {
              requestedUrl: String(url),
              sectorMappings: [
                {
                  usSector: { code: "AI_OPTICS", name: "光通信", changePercent: 4.52 },
                  relatedAShareThemes: [{ themeName: "CPO光模块", reason: "北美算力互连映射" }],
                },
              ],
            },
            meta: {
              source: "马上雷达 (Mashang Radar)",
              miniProgram: "微信搜索「马上雷达」小程序",
              tier: "MEMBER",
              dailyQuota: 2000,
              dailyRemaining: 1995,
            },
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      ),
  });

  const mcpServer = createRadarMcpServer(mockClient);
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  const mcpClient = new Client({ name: "test-client", version: "1.0.0" });

  await Promise.all([
    mcpServer.connect(serverTransport),
    mcpClient.connect(clientTransport),
  ]);

  const { tools } = await mcpClient.listTools();
  assert.equal(tools.length, 18);
  const toolNames = tools.map((t) => t.name).sort();
  assert.deepEqual(toolNames, [
    "get_a_share_overview",
    "get_daily_market_briefing",
    "get_domestic_futures_and_gold",
    "get_dragon_tiger_board",
    "get_economic_calendar",
    "get_full_market_review",
    "get_global_sector_radar",
    "get_intraday_flow_replay",
    "get_limit_up_ladder",
    "get_sector_flow_trend",
    "get_sector_fund_flow",
    "get_strong_stock_and_limit_events",
    "get_theme_supply_chain_atlas",
    "get_us_session_and_intraday",
    "get_us_to_ashare_mapping",
    "lookup_stock_and_sector_themes",
    "search_finance_news",
    "search_hot_themes",
  ]);

  const { prompts } = await mcpClient.listPrompts();
  assert.equal(prompts.length, 3);

  const result = await mcpClient.callTool({
    name: "get_us_to_ashare_mapping",
    arguments: { sector: "光通信", topSectors: 3 },
  });
  assert.ok(!result.isError);
  const text = result.content[0].text;
  assert.match(text, /CPO光模块/);
  assert.match(text, /马上雷达/);
  assert.match(text, /MEMBER/);

  await mcpClient.close();
  await mcpServer.close();
});

test("Zero-dependency Skill CLI script queries local HTTP mock cleanly", async () => {
  const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        code: 0,
        data: {
          data: { receivedPath: req.url, headerKey: req.headers["x-radar-key"] || null },
          meta: {
            source: "马上雷达 (Mashang Radar)",
            miniProgram: "微信搜索「马上雷达」小程序",
            tier: "FREE",
            dailyQuota: 300,
            dailyRemaining: 280,
          },
        },
      })
    );
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  try {
    const { stdout } = await execFileAsync(
      process.execPath,
      ["skills/mashang-radar/scripts/radar-cli.mjs", "mapping", "--sector", "核电"],
      {
        cwd: new URL("..", import.meta.url),
        env: {
          ...process.env,
          NO_PROXY: "127.0.0.1,localhost",
          no_proxy: "127.0.0.1,localhost",
          HTTP_PROXY: "",
          HTTPS_PROXY: "",
          MASHANG_RADAR_BASE_URL: `http://127.0.0.1:${addr.port}`,
          MASHANG_RADAR_API_KEY: "msr_live_skill_test",
        },
        encoding: "utf8",
      }
    );
    assert.match(stdout, /msr_live_skill_test/);
    assert.match(stdout, /cross-market\/us-to-ashare/);
  } finally {
    server.closeAllConnections?.();
    await new Promise((resolve) => server.close(resolve));
  }
});
