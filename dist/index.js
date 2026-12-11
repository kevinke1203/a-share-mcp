#!/usr/bin/env node
import { realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { formatEnvelopeForLlm, formatStockTableForLlm, MashangRadarClient, PACKAGE_VERSION, RadarApiError, } from "./client.js";
import { registerRadarPrompts } from "./prompts.js";
import { registerRadarTools } from "./tools.js";
export function createRadarMcpServer(client = new MashangRadarClient()) {
    const server = new McpServer({
        name: "a-share-mcp",
        version: PACKAGE_VERSION,
    });
    registerRadarTools(server, client);
    registerRadarPrompts(server);
    return server;
}
async function runCli(args) {
    const subcommand = args[0] || "help";
    const client = new MashangRadarClient();
    const rawJson = args.includes("--json");
    const fmtOpt = { rawJson };
    const parseFlag = (flag) => {
        const idx = args.indexOf(flag);
        return idx >= 0 && idx + 1 < args.length ? args[idx + 1] : undefined;
    };
    try {
        switch (subcommand) {
            case "overview": {
                const res = await client.get("/a-share/overview");
                console.log(formatEnvelopeForLlm("马上雷达 · A股大盘全景", res, fmtOpt));
                return;
            }
            case "quotes": {
                const codes = parseFlag("--codes") || args[1];
                const res = await client.get("/a-share/stocks/quotes", { codes });
                console.log(formatStockTableForLlm("马上雷达 · A股个股实时行情与主力资金", res, fmtOpt));
                return;
            }
            case "screener": {
                const res = await client.get("/a-share/stocks/screener", {
                    theme: parseFlag("--theme"),
                    minChangePercent: parseFlag("--min-change"),
                    maxChangePercent: parseFlag("--max-change"),
                    minAmountYi: parseFlag("--min-amount"),
                    minMainInflowWan: parseFlag("--min-inflow"),
                    maxMainInflowWan: parseFlag("--max-inflow"),
                    excludeSuspended: args.includes("--include-suspended") ? "false" : "true",
                    sortBy: parseFlag("--sort") || "changePercent",
                    sortOrder: parseFlag("--order") || "desc",
                    limit: parseFlag("--limit") || "15",
                });
                console.log(formatStockTableForLlm("马上雷达 · A股盘中实时异动筛选结果", res, fmtOpt));
                return;
            }
            case "limit-up": {
                const res = await client.get("/a-share/limit-up", {
                    historyDays: parseFlag("--days"),
                    firstBoardLimit: parseFlag("--limit"),
                });
                console.log(formatEnvelopeForLlm("马上雷达 · 连板天梯与涨停复盘", res, fmtOpt));
                return;
            }
            case "sector-flow": {
                const res = await client.get("/a-share/sector-flow", {
                    period: parseFlag("--period"),
                    limit: parseFlag("--limit"),
                });
                console.log(formatEnvelopeForLlm("马上雷达 · 板块主力资金流", res, fmtOpt));
                return;
            }
            case "dragon-tiger": {
                const res = await client.get("/a-share/dragon-tiger", {
                    date: parseFlag("--date"),
                });
                console.log(formatEnvelopeForLlm("马上雷达 · 游资与机构龙虎榜", res, fmtOpt));
                return;
            }
            case "global": {
                const market = parseFlag("--market") || "ALL";
                const res = await client.get("/global/sectors", { market });
                console.log(formatEnvelopeForLlm(`马上雷达 · 全球产业雷达 (${market})`, res, fmtOpt));
                return;
            }
            case "mapping": {
                const res = await client.get("/cross-market/us-to-ashare", {
                    sector: parseFlag("--sector"),
                    topSectors: parseFlag("--top"),
                });
                console.log(formatEnvelopeForLlm("马上雷达 · 美股产业映射 A 股题材", res, fmtOpt));
                return;
            }
            case "themes": {
                const res = await client.get("/themes/ranking", {
                    keyword: parseFlag("--keyword"),
                    category: parseFlag("--category"),
                    filter: parseFlag("--filter"),
                    sortBy: parseFlag("--sort") || "changePercent",
                    sortOrder: parseFlag("--order") || "desc",
                    limit: parseFlag("--limit") || "15",
                });
                console.log(formatEnvelopeForLlm("马上雷达 · A股热门题材榜", res, fmtOpt));
                return;
            }
            case "market-review": {
                const res = await client.get("/a-share/market-review", {
                    industryPeriod: parseFlag("--period") || "INSTANT",
                    dailyDays: parseFlag("--days") || "5",
                });
                console.log(formatEnvelopeForLlm("马上雷达 · 全维市场复盘聚合报告", res, fmtOpt));
                return;
            }
            case "intraday-flow": {
                const res = await client.get("/a-share/intraday-flow", {
                    at: parseFlag("--at"),
                    category: parseFlag("--category") || "INDUSTRY",
                    metric: parseFlag("--metric") || "main",
                    limit: parseFlag("--limit") || "10",
                });
                console.log(formatEnvelopeForLlm("马上雷达 · 盘中五档资金回放与拐点时间轴", res, fmtOpt));
                return;
            }
            case "us-sessions": {
                const res = await client.get("/global/us-sessions", {
                    session: parseFlag("--session"),
                    sector: parseFlag("--sector"),
                    tradeDate: parseFlag("--date"),
                });
                console.log(formatEnvelopeForLlm("马上雷达 · 美股四时段行情与产业日内分时", res, fmtOpt));
                return;
            }
            case "news": {
                const res = await client.get("/news/search", {
                    keyword: parseFlag("--keyword"),
                    minImportance: parseFlag("--importance") || "3",
                    limit: parseFlag("--limit") || "20",
                });
                console.log(formatEnvelopeForLlm("马上雷达 · 7×24 财经快讯星级检索", res, fmtOpt));
                return;
            }
            case "briefing": {
                const res = await client.get("/briefing/latest", {
                    newsLimit: parseFlag("--limit") || "12",
                });
                console.log(formatEnvelopeForLlm("马上雷达 · 每日早报与全球快讯", res, fmtOpt));
                return;
            }
            case "calendar": {
                const res = await client.get("/calendar", {
                    startDate: parseFlag("--start"),
                    endDate: parseFlag("--end"),
                    minImportance: parseFlag("--importance") || "2",
                    limit: parseFlag("--limit") || "40",
                });
                console.log(formatEnvelopeForLlm("马上雷达 · 全球财经日历与财报计划", res, fmtOpt));
                return;
            }
            case "futures-gold": {
                const res = await client.get("/commodities/futures-and-gold", {
                    exchange: parseFlag("--exchange") || "ALL",
                    keyword: parseFlag("--keyword"),
                    includeGold: args.includes("--no-gold") ? "false" : "true",
                });
                console.log(formatEnvelopeForLlm("马上雷达 · 国内期货与实时金价", res, fmtOpt));
                return;
            }
            case "sector-trend": {
                const res = await client.get("/a-share/sector-flow-trend", {
                    sector: parseFlag("--sector"),
                    category: parseFlag("--category"),
                    days: parseFlag("--days") || "10",
                    tradeDate: parseFlag("--date"),
                });
                console.log(formatEnvelopeForLlm("马上雷达 · 板块多日连续资金趋势", res, fmtOpt));
                return;
            }
            case "strong-stocks": {
                const res = await client.get("/a-share/strong-stocks", {
                    code: parseFlag("--code"),
                    tradeDate: parseFlag("--date"),
                    poolLimit: parseFlag("--limit") || "20",
                });
                console.log(formatEnvelopeForLlm("马上雷达 · 强势股池与封板时间轴", res, fmtOpt));
                return;
            }
            case "lookup": {
                const query = parseFlag("--query") || args[1];
                const res = await client.get("/themes/lookup", { query });
                console.log(formatEnvelopeForLlm("马上雷达 · 个股与板块题材穿透", res, fmtOpt));
                return;
            }
            case "atlas": {
                const theme = parseFlag("--theme") || args[1];
                const res = await client.get("/themes/atlas", { theme });
                console.log(formatEnvelopeForLlm("马上雷达 · 题材上下游产业链图谱", res, fmtOpt));
                return;
            }
            default: {
                console.log([
                    "A股 & 全球跨市场盯盘 CLI & MCP Server (a-share-mcp · 马上雷达开源)",
                    "GitHub: https://github.com/kevinke1203/a-share-mcp",
                    "",
                    "用法：",
                    "  a-share-mcp                         启动标准 MCP Server (stdio)",
                    "  a-share-mcp cli market-review       【复盘王牌】一键全维市场复盘 (--period INSTANT --days 5)",
                    "  a-share-mcp cli quotes              【实时个股】批量查A股实时行情与主力资金 (--codes 300308,002371)",
                    "  a-share-mcp cli screener            【实时选股】盘中异动量化筛选 (--theme 光模块 --min-change 3 --min-amount 10 --sort mainNetInflow)",
                    "  a-share-mcp cli intraday-flow       盘中五档资金回放与拐点时间轴 (--at 10:30 --metric main)",
                    "  a-share-mcp cli overview            A股大盘与情绪速览",
                    "  a-share-mcp cli limit-up            A股连板天梯与涨停突破",
                    "  a-share-mcp cli strong-stocks       A股强势股池与个股封板/炸板时间轴 (--code 300308)",
                    "  a-share-mcp cli sector-flow         A股板块即时主力资金雷达",
                    "  a-share-mcp cli sector-trend        板块多日连续资金趋势 (--sector 半导体 --days 10)",
                    "  a-share-mcp cli dragon-tiger        知名游资与机构龙虎榜 (--date YYYY-MM-DD)",
                    "  a-share-mcp cli global              全球跨市场产业雷达 (--market ALL|US|KR|METAL|MACRO)",
                    "  a-share-mcp cli us-sessions         美股夜盘/盘前/盘中/盘后与产业日内曲线 (--session OVERNIGHT --sector 光通信)",
                    "  a-share-mcp cli futures-gold        国内主力期货与实时金价 (--exchange ALL --keyword 碳酸锂)",
                    "  a-share-mcp cli mapping             美股产业异动映射 A 股题材 (--sector 关键词 --top 5)",
                    "  a-share-mcp cli themes              A股题材涨幅榜与多维筛选 (--keyword 关键词 --category 科技)",
                    "  a-share-mcp cli lookup              个股反查题材 & 板块题材穿透 (--query 中际旭创)",
                    "  a-share-mcp cli atlas               【会员】题材完整产业链上下游拆解 (--theme 光模块)",
                    "  a-share-mcp cli calendar            全球宏观财经日历与A股财报计划 (--start YYYY-MM-DD)",
                    "  a-share-mcp cli briefing            每日盘前早报与最新快讯",
                    "  a-share-mcp cli news                7×24 财经快讯星级检索 (--importance 4 --keyword 算力)",
                    "  （任意 cli 子命令可加 --json 输出完整原始 JSON，方便接入 jq/Python 脚本）",
                    "",
                    "免费领取 API Key：微信搜索打开「马上雷达」小程序 → 我的 → AI 盯盘接入（API Key）",
                ].join("\n"));
            }
        }
    }
    catch (err) {
        const msg = err instanceof RadarApiError ? err.message : String(err);
        console.error(msg);
        process.exitCode = 1;
    }
}
async function main() {
    const args = process.argv.slice(2);
    if (args[0] === "cli" || args[0] === "--help" || args[0] === "-h") {
        await runCli(args[0] === "cli" ? args.slice(1) : ["help"]);
        return;
    }
    const server = createRadarMcpServer();
    const transport = new StdioServerTransport();
    await server.connect(transport);
}
function checkIsDirectRun() {
    const entry = process.argv[1];
    if (!entry)
        return false;
    try {
        return import.meta.url === pathToFileURL(realpathSync(entry)).href;
    }
    catch {
        return false;
    }
}
if (checkIsDirectRun()) {
    main().catch((error) => {
        console.error("Fatal error starting a-share-mcp:", error);
        process.exit(1);
    });
}
