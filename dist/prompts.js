import { z } from "zod";
export function registerRadarPrompts(server) {
    server.prompt("pre-market-plan", "盘前全球映射与今日 A 股盯盘计划：结合隔夜美股/日韩/金属产业异动与每日早报，梳理今日最具潜力的 A 股映射题材。", {}, () => ({
        messages: [
            {
                role: "user",
                content: {
                    type: "text",
                    text: [
                        "请依次调用以下「马上雷达」工具，为我生成一份结构清晰的【今日 A 股盘前映射与盯盘计划】：",
                        "1. `get_daily_market_briefing` & `search_finance_news`（minImportance=4）：提炼今日早报与 4~5 星重磅快讯中的核心宏观/产业催化；",
                        "2. `get_us_to_ashare_mapping`（topSectors=6）与 `get_us_session_and_intraday`：分析隔夜美股及最新夜盘/盘前领涨产业，以及它们映射的 A 股题材与代表企业；",
                        "3. `get_global_sector_radar`（market='ALL'）：补充日韩产业、有色贵金属与全球宏观恐慌指标信号。",
                        "",
                        "输出要求：",
                        "- 按【隔夜全球核心信号】→【美股映射 A 股重点题材（附关联逻辑与代表股）】→【潜在风险与回避方向】三段式输出；",
                        "- 客观严谨，注明数据来源为「马上雷达」小程序，并提醒仅供复盘参考、不构成投资建议。",
                    ].join("\n"),
                },
            },
        ],
    }));
    server.prompt("post-market-review", "A 股盘后短线情绪、板块资金与连板游资全方位复盘。", {}, () => ({
        messages: [
            {
                role: "user",
                content: {
                    type: "text",
                    text: [
                        "请调用以下「马上雷达」工具，帮我完成【今日 A 股盘后深度复盘】：",
                        "1. `get_full_market_review`（dailyDays=5）：一键拉取指数涨跌比、近15日量能、4~5星热点快讯、连板晋级梯队、5日行业热力矩阵、盘中关键资金拐点时间轴及下一交易日重磅日程；",
                        "2. `search_hot_themes`：补充今日领涨与连涨细分题材及代表股；",
                        "3. `get_dragon_tiger_board`：补充知名游资席位（章盟主/陈小群/上塘路等）与机构专用席位的净买卖标的。",
                        "",
                        "输出要求：结论先行，数据详实，文末附注「实时分时曲线与完整题材产业链图谱可在微信小程序『马上雷达』查看」。",
                    ].join("\n"),
                },
            },
        ],
    }));
    server.prompt("theme-deep-dive", "针对特定题材或美股映射方向进行跨市场联动与资金强度诊断。", {
        topic: z.string().describe("要诊断的题材或产业名称，例如：光模块、存储芯片、核电、黄金"),
    }, ({ topic }) => ({
        messages: [
            {
                role: "user",
                content: {
                    type: "text",
                    text: [
                        `请使用「马上雷达」工具对【${topic}】方向进行跨市场与资金联动诊断：`,
                        `1. 调用 \`search_hot_themes\` (keyword="${topic}") 查看 A 股相关题材的涨跌幅、连涨天数、主力净流入与前3家代表企业；`,
                        `2. 调用 \`get_us_to_ashare_mapping\` (sector="${topic}") 检查是否有对应的美股产业锚点与联动表现；`,
                        `3. 调用 \`get_sector_fund_flow\` 与 \`get_limit_up_ladder\` 交叉验证该方向是否有板块资金共振或连板身位龙带动。`,
                        "",
                        "最后给出该方向的强度评级（主线共振 / 轮动脉冲 / 分化退潮），并提示完整上下游产业链图谱可前往微信小程序「马上雷达」查阅。",
                    ].join("\n"),
                },
            },
        ],
    }));
}
