import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import {
  formatEnvelopeForLlm,
  MashangRadarClient,
  RadarApiError,
} from "./client.js";

function toToolResult(title: string, fn: () => Promise<unknown>) {
  return fn()
    .then((envelope: any) => ({
      content: [
        {
          type: "text" as const,
          text: formatEnvelopeForLlm(title, envelope),
        },
      ],
    }))
    .catch((err: unknown) => {
      const message =
        err instanceof RadarApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : String(err);
      return {
        isError: true,
        content: [
          {
            type: "text" as const,
            text: `⚠️ ${title}调用异常：\n${message}`,
          },
        ],
      };
    });
}

export function registerRadarTools(
  server: McpServer,
  client: MashangRadarClient
): void {
  server.tool(
    "get_a_share_overview",
    "获取 A 股大盘全景速览：包含上证指数/创业板指、沪深涨跌平家数、两市成交额与放缩量预测、市场情绪分与恐慌指数、融资余额近10日趋势。适合回答“今天A股大盘怎么样/市场情绪如何/放量还是缩量”等问题。",
    {},
    async () =>
      toToolResult("马上雷达 · A股大盘与市场情绪全景", () =>
        client.get("/a-share/overview")
      )
  );

  server.tool(
    "get_limit_up_ladder",
    "获取 A 股涨停复盘与连板天梯：包含最高连板高度、各连板梯队晋级股、炸板/跌停统计、晋级率、涨停突破60日/历史新高股，以及近 N 个交易日连板情绪周期。适合短线打板与情绪周期复盘。",
    {
      historyDays: z
        .number()
        .int()
        .min(5)
        .max(30)
        .default(10)
        .describe("回看连板情绪历史天数（5-30，默认10）"),
      firstBoardLimit: z
        .number()
        .int()
        .min(5)
        .max(25)
        .default(15)
        .describe("首板代表股返回条数上限（5-25，默认15；2板及以上梯队全量返回）"),
    },
    async ({ historyDays, firstBoardLimit }) =>
      toToolResult("马上雷达 · A股连板天梯与涨停突破复盘", () =>
        client.get("/a-share/limit-up", { historyDays, firstBoardLimit })
      )
  );

  server.tool(
    "get_sector_fund_flow",
    "获取 A 股板块资金雷达：包含东方财富主力净流入/净流出前列的板块、小单资金动向，以及同花顺行业资金流榜单。适合判断当日主线资金进攻与退潮方向。",
    {
      period: z
        .string()
        .optional()
        .describe("同花顺行业资金统计周期（可选，默认即时榜单）"),
      limit: z
        .number()
        .int()
        .min(5)
        .max(20)
        .default(10)
        .describe("板块流入/流出榜单截取条数（5-20，默认10）"),
    },
    async ({ period, limit }) =>
      toToolResult("马上雷达 · A股板块与行业主力资金流向", () =>
        client.get("/a-share/sector-flow", { period, limit })
      )
  );

  server.tool(
    "get_dragon_tiger_board",
    "获取 A 股龙虎榜与知名游资/机构席位动向：查看章盟主、陈小群、呼家楼、拉萨天团等知名游资及机构席位当日或指定交易日的净买入/卖出标的。",
    {
      date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .optional()
        .describe("交易日期（YYYY-MM-DD 格式，不传则默认最新交易日）"),
    },
    async ({ date }) =>
      toToolResult("马上雷达 · 游资席位与机构龙虎榜", () =>
        client.get("/a-share/dragon-tiger", { date })
      )
  );

  server.tool(
    "get_global_sector_radar",
    "获取全球跨市场产业行情雷达：覆盖美股细分产业（含夜盘/盘前/盘中/盘后状态、连涨连跌天数、领涨代表股）、日韩核心产业、有色/贵金属产业及全球宏观指标（VXX恐慌期货、美债、汇率等）。",
    {
      market: z
        .enum(["ALL", "US", "KR", "METAL", "MACRO"])
        .default("ALL")
        .describe(
          "目标市场：ALL(全部概览)、US(美股产业)、KR(日韩产业)、METAL(金属产业)、MACRO(全球宏观)"
        ),
    },
    async ({ market }) =>
      toToolResult(`马上雷达 · 全球跨市场产业雷达 (${market})`, () =>
        client.get("/global/sectors", { market })
      )
  );

  server.tool(
    "get_us_to_ashare_mapping",
    "【跨市场王牌工具】查询美股产业异动对应的 A 股题材映射：不传 sector 时自动挑选隔夜/当前涨跌幅最大的美股核心产业，返回美股产业涨幅及映射关联的 A 股题材实时涨跌幅、主力资金流与前3家代表股。适合盘前制定 A 股映射盯盘策略。",
    {
      sector: z
        .string()
        .optional()
        .describe(
          "可选：美股产业代码、中文名或领涨美股代码关键词（如“光通信”、“存储”、“核电”、“NVDA”）；留空则自动返回美股异动最大的前 N 个产业及其 A 股映射"
        ),
      topSectors: z
        .number()
        .int()
        .min(1)
        .max(10)
        .default(5)
        .describe("当未指定特定产业时，自动提取美股异动前 N 大产业（1-10，默认5）"),
    },
    async ({ sector, topSectors }) =>
      toToolResult("马上雷达 · 美股产业异动 → A股题材跨市场映射", () =>
        client.get("/cross-market/us-to-ashare", { sector, topSectors })
      )
  );

  server.tool(
    "search_hot_themes",
    "检索 A 股热门题材涨幅榜或按关键词搜索题材/概念/成分股：返回题材实时涨跌幅、连涨天数、主力净流入及前3家代表企业摘要（完整产业链上下游图谱可在微信小程序「马上雷达」查看）。",
    {
      keyword: z
        .string()
        .optional()
        .describe("可选：题材名称、细分方向或 A 股公司名称/6位股票代码关键词"),
      sortBy: z
        .enum(["changePercent", "streakDays"])
        .default("changePercent")
        .describe("排序字段：changePercent(按涨跌幅) 或 streakDays(按连涨/连跌天数)"),
      sortOrder: z
        .enum(["desc", "asc"])
        .default("desc")
        .describe("排序方向：desc(降序，看领涨) 或 asc(升序，看领跌)"),
      limit: z
        .number()
        .int()
        .min(1)
        .max(20)
        .default(15)
        .describe("返回条数（1-20，默认15）"),
    },
    async ({ keyword, sortBy, sortOrder, limit }) =>
      toToolResult("马上雷达 · A股题材排行榜与检索", () =>
        client.get("/themes/ranking", { keyword, sortBy, sortOrder, limit })
      )
  );

  server.tool(
    "get_daily_market_briefing",
    "获取马上雷达最新发布的每日盘前早报与全球 7x24 实时重要财经快讯。适合早晨开盘前 3 分钟快速掌握隔夜宏观事件、行业催化与政策动向。",
    {
      newsLimit: z
        .number()
        .int()
        .min(1)
        .max(20)
        .default(12)
        .describe("附带返回的最新财经快讯条数（1-20，默认12）"),
    },
    async ({ newsLimit }) =>
      toToolResult("马上雷达 · 每日盘前早报与全球财经快讯", () =>
        client.get("/briefing/latest", { newsLimit })
      )
  );

  server.tool(
    "get_economic_calendar",
    "获取全球重磅宏观财经日历（CPI/非农/美联储议息/PMI等）与 A 股公司财报披露计划（需配置马上雷达免费或会员 API Key）。适合回答“本周有哪些重要宏观事件或财报避雷/催化”等问题。",
    {
      startDate: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .optional()
        .describe("开始日期（YYYY-MM-DD，默认今天）"),
      endDate: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .optional()
        .describe("结束日期（YYYY-MM-DD，默认往后7天，单次最多30天）"),
      minImportance: z
        .number()
        .int()
        .min(1)
        .max(5)
        .default(2)
        .describe("最低重要度星级过滤（1-5，默认2；3及以上为重点事件）"),
      limit: z
        .number()
        .int()
        .min(5)
        .max(80)
        .default(40)
        .describe("最大返回事件数（5-80，默认40）"),
    },
    async ({ startDate, endDate, minImportance, limit }) =>
      toToolResult("马上雷达 · 全球宏观财经日历与A股财报披露计划", () =>
        client.get("/calendar", { startDate, endDate, minImportance, limit })
      )
  );

  server.tool(
    "get_domestic_futures_and_gold",
    "获取国内六大期货交易所主力合约实时行情（沪金/沪银/沪铜/碳酸锂/多晶硅/原油/螺纹钢/铁矿石/股指/国债期货等）及实时黄金价格（黄金9999、品牌金饰、银行金条、黄金回收价）。适合周期股、大宗商品与贵金属映射分析。",
    {
      exchange: z
        .enum(["ALL", "SHFE", "INE", "DCE", "CZCE", "GFEX", "CFFEX"])
        .default("ALL")
        .describe(
          "交易所筛选：ALL(全部)、SHFE(上期所)、INE(上期能源)、DCE(大商所)、CZCE(郑商所)、GFEX(广期所-碳酸锂/多晶硅)、CFFEX(中金所-股指/国债)"
        ),
      keyword: z
        .string()
        .optional()
        .describe("可选：品种名称或代码过滤（如“碳酸锂”、“黄金”、“铜”、“原油”、“国债”）"),
      includeGold: z
        .boolean()
        .default(true)
        .describe("是否同时返回国内现货黄金、品牌金店与银行金条报价（默认 true）"),
    },
    async ({ exchange, keyword, includeGold }) =>
      toToolResult("马上雷达 · 国内主力商品/金融期货与实时金价", () =>
        client.get("/commodities/futures-and-gold", {
          exchange,
          keyword,
          includeGold,
        })
      )
  );

  server.tool(
    "get_sector_flow_trend",
    "获取 A 股板块连续多日主力资金流向趋势与盘后板块日度资金排行：支持直接输入中文板块名称（如“半导体”、“光学光电子”）或 BK 代码，查看最近 N 个交易日主力/超大单/大单/小单是连续吸金还是边拉边撤。",
    {
      sector: z
        .string()
        .optional()
        .describe(
          "可选：板块中文名称或东财 BK 代码（如“半导体”、“算力”、“BK1036”）；不传则返回最新交易日全市场日度板块资金流入/流出排行榜"
        ),
      category: z
        .enum(["industry", "concept"])
        .optional()
        .describe("可选：板块类别过滤 industry(行业板块) 或 concept(概念板块)"),
      days: z
        .number()
        .int()
        .min(3)
        .max(30)
        .default(10)
        .describe("回看连续交易日天数（3-30，默认10）"),
      tradeDate: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .optional()
        .describe("可选：指定历史交易日截面（YYYY-MM-DD）"),
    },
    async ({ sector, category, days, tradeDate }) =>
      toToolResult("马上雷达 · 板块多日连续资金流趋势与日度复盘", () =>
        client.get("/a-share/sector-flow-trend", {
          sector,
          category,
          days,
          tradeDate,
        })
      )
  );

  server.tool(
    "get_strong_stock_and_limit_events",
    "获取 A 股强势股池（高换手/新高/连板断板反包候选池）以及指定个股当日涨停封板、炸板开板、回封的精确分钟级时间轴。适合超短线龙头分歧与封单质量诊断。",
    {
      code: z
        .string()
        .optional()
        .describe("可选：6位 A 股股票代码（如 '300308' 或 '000001'），传入后将额外查询该股当日精确封板/炸板时间轴事件"),
      tradeDate: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .optional()
        .describe("可选：查询个股封板事件的交易日（YYYY-MM-DD，默认最新交易日）"),
      poolLimit: z
        .number()
        .int()
        .min(5)
        .max(40)
        .default(20)
        .describe("强势股池返回标的上限（5-40，默认20）"),
    },
    async ({ code, tradeDate, poolLimit }) =>
      toToolResult("马上雷达 · A股强势股池与个股封板/炸板时间轴", () =>
        client.get("/a-share/strong-stocks", { code, tradeDate, poolLimit })
      )
  );

  server.tool(
    "lookup_stock_and_sector_themes",
    "个股反查所属题材 & 东财板块↔马上雷达细分题材双向穿透：输入任意 A 股股票代码/股票名称（如“300308”或“中际旭创”）或东财板块名称/BK代码（如“光学光电子”），一键定位其归属的全部细分题材、实时涨跌幅与交叉印证板块。",
    {
      query: z
        .string()
        .min(1)
        .describe("必填：A股股票代码、公司简称、题材关键词或东财板块名称/BK代码"),
    },
    async ({ query }) =>
      toToolResult(`马上雷达 · 个股与板块题材归属穿透 (${query})`, () =>
        client.get("/themes/lookup", { query })
      )
  );

  server.tool(
    "get_theme_supply_chain_atlas",
    "【雷达会员高阶工具】拆解单个题材的完整上下游产业链图谱（上游材料/设备 → 中游制造/封装 → 下游终端应用各细分环节节点、核心逻辑与关联企业实时行情）。若当前为免费版 API Key，将返回产业链大环节目录预览与会员解锁指引。",
    {
      theme: z
        .string()
        .min(1)
        .describe("必填：题材名称或题材 ID（如“CPO光模块”、“核电”、“固态电池”、“HBM存储”）"),
    },
    async ({ theme }) =>
      toToolResult(`马上雷达 · 题材上下游产业链图谱拆解 (${theme})`, () =>
        client.get("/themes/atlas", { theme })
      )
  );
}
