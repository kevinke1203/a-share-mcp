#!/usr/bin/env node
/**
 * Zero-dependency CLI for Mashang Radar AI Skill (Node.js >= 18).
 * Can be copied standalone into ~/.claude/skills/mashang-radar or .agents/skills/mashang-radar.
 */

const BASE_URL = (process.env.MASHANG_RADAR_BASE_URL || "https://www.mashangoffer.com").replace(/\/+$/, "");
const API_KEY = (process.env.MASHANG_RADAR_API_KEY || "").trim();

const ROUTES = {
  "market-review": { path: "/a-share/market-review", title: "全维市场复盘聚合报告", flags: { "--period": "industryPeriod", "--days": "dailyDays" } },
  quotes: { path: "/a-share/stocks/quotes", title: "A股个股实时行情与主力资金", flags: { "--codes": "codes" } },
  screener: {
    path: "/a-share/stocks/screener",
    title: "A股盘中实时异动筛选结果",
    flags: {
      "--theme": "theme",
      "--min-change": "minChangePercent",
      "--max-change": "maxChangePercent",
      "--min-amount": "minAmountYi",
      "--min-inflow": "minMainInflowWan",
      "--max-inflow": "maxMainInflowWan",
      "--sort": "sortBy",
      "--order": "sortOrder",
      "--limit": "limit",
    },
  },
  "intraday-flow": { path: "/a-share/intraday-flow", title: "盘中五档资金分时回放与关键拐点时间轴", flags: { "--at": "at", "--category": "category", "--metric": "metric", "--limit": "limit" } },
  overview: { path: "/a-share/overview", title: "A股大盘与情绪全景" },
  "limit-up": { path: "/a-share/limit-up", title: "A股连板天梯与涨停突破", flags: { "--days": "historyDays", "--limit": "firstBoardLimit" } },
  "strong-stocks": { path: "/a-share/strong-stocks", title: "A股强势股池与个股封板时间轴", flags: { "--code": "code", "--date": "tradeDate", "--limit": "poolLimit" } },
  "sector-flow": { path: "/a-share/sector-flow", title: "A股板块主力资金雷达", flags: { "--period": "period", "--limit": "limit" } },
  "sector-trend": { path: "/a-share/sector-flow-trend", title: "板块多日连续资金流趋势", flags: { "--sector": "sector", "--category": "category", "--days": "days", "--date": "tradeDate" } },
  "dragon-tiger": { path: "/a-share/dragon-tiger", title: "知名游资与机构龙虎榜", flags: { "--date": "date" } },
  global: { path: "/global/sectors", title: "全球跨市场产业雷达", flags: { "--market": "market" } },
  "us-sessions": { path: "/global/us-sessions", title: "美股四时段行情与产业日内分时", flags: { "--session": "session", "--sector": "sector", "--date": "tradeDate" } },
  "futures-gold": { path: "/commodities/futures-and-gold", title: "国内主力期货与实时金价", flags: { "--exchange": "exchange", "--keyword": "keyword" } },
  mapping: { path: "/cross-market/us-to-ashare", title: "美股产业异动映射 A 股题材", flags: { "--sector": "sector", "--top": "topSectors" } },
  themes: { path: "/themes/ranking", title: "A股热门题材排行与多维检索", flags: { "--keyword": "keyword", "--category": "category", "--filter": "filter", "--sort": "sortBy", "--order": "sortOrder", "--limit": "limit" } },
  lookup: { path: "/themes/lookup", title: "个股与板块题材归属穿透", flags: { "--query": "query" } },
  atlas: { path: "/themes/atlas", title: "题材完整上下游产业链图谱", flags: { "--theme": "theme" } },
  calendar: { path: "/calendar", title: "全球宏观财经日历与财报披露计划", flags: { "--start": "startDate", "--end": "endDate", "--importance": "minImportance", "--limit": "limit" } },
  briefing: { path: "/briefing/latest", title: "每日盘前早报与全球快讯", flags: { "--limit": "newsLimit" } },
  news: { path: "/news/search", title: "7×24 全球财经快讯星级检索", flags: { "--keyword": "keyword", "--importance": "minImportance", "--limit": "limit" } },
};

function compactValue(value) {
  if (value === null || value === undefined || value === "") return undefined;
  if (Array.isArray(value)) {
    const arr = value.map(compactValue).filter((v) => v !== undefined);
    return arr.length === 0 ? undefined : arr;
  }
  if (typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      const cv = compactValue(v);
      if (cv !== undefined) out[k] = cv;
    }
    return Object.keys(out).length === 0 ? undefined : out;
  }
  return value;
}

async function run() {
  const args = process.argv.slice(2);
  const cmd = args[0];
  const rawJson = args.includes("--json");
  const route = ROUTES[cmd];
  if (!route) {
    console.log("用法: node radar-cli.mjs <market-review|quotes|screener|intraday-flow|overview|limit-up|strong-stocks|sector-flow|sector-trend|dragon-tiger|global|us-sessions|futures-gold|mapping|themes|lookup|atlas|calendar|briefing|news> [options] [--json]");
    process.exit(cmd === "--help" || cmd === "-h" || !cmd ? 0 : 1);
  }

  const prefix = BASE_URL.endsWith("/api") ? "" : "/api";
  const url = new URL(`${BASE_URL}${prefix}/open/v1${route.path}`);

  if (route.flags) {
    for (const [flag, paramName] of Object.entries(route.flags)) {
      const idx = args.indexOf(flag);
      if (idx >= 0 && args[idx + 1]) {
        url.searchParams.set(paramName, args[idx + 1]);
      }
    }
  }

  const headers = {
    Accept: "application/json",
    "User-Agent": "mashang-radar-skill/0.1.4",
  };
  if (API_KEY) {
    headers["X-Radar-Key"] = API_KEY;
  }

  const res = await fetch(url.toString(), { headers });
  const body = await res.json().catch(() => null);

  if (!res.ok || !body || body.code !== 0 || !body.data) {
    const msg = body?.msg || `HTTP ${res.status}`;
    const retryAfter = res.headers?.get("retry-after");
    console.error(`查询失败 (${res.status}): ${msg}`);
    if (res.status === 429 && retryAfter) {
      console.error(`⏳ 触发分钟级突发限流（不扣除日额度），请约 ${retryAfter} 秒后重试。`);
    } else if (res.status === 401 || res.status === 429) {
      console.error("👉 微信搜索打开「马上雷达」小程序 → 我的 → AI 盯盘接入（API Key），免费获取专属密钥并设置 MASHANG_RADAR_API_KEY。");
    }
    process.exit(1);
  }

  if (rawJson) {
    console.log(JSON.stringify(body.data, null, 2));
    return;
  }

  const { data, meta } = body.data;
  console.log(`# 马上雷达 · ${route.title}`);
  console.log(JSON.stringify(compactValue(data) ?? {}));
  console.log(`---\n数据来源: ${meta.source} | 通道: ${meta.tier} (剩余 ${meta.dailyRemaining}/${meta.dailyQuota}) | 延伸: ${meta.miniProgram}`);
  if (meta.notice) console.log(`提示: ${meta.notice}`);
}

run().catch((err) => {
  console.error("网络异常:", err.message || err);
  process.exit(1);
});
