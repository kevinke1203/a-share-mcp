---
name: mashang-radar
description: A 股与全球跨市场 AI 量化投研数据底座：提取市场情绪与流动性预测因子、五档微观资金流与日内分时回放、涨停晋级率矩阵与高度周期、聪明钱席位资金行为、美股/日韩/期货跨市场动量映射及产业链上下游知识图谱。当用户进行量化因子挖掘、跨市场信号推演、日内微观资金归因、事件驱动排雷或全维量化复盘时触发此技能。
---

# 马上雷达 (Mashang Radar) AI 量化投研与跨市场信号 Skill

本技能通过「马上雷达」官方公开网关（`/api/open/v1`）获取清洗后的高信噪比财经数据，内置零外部依赖的 Node.js 脚本 `scripts/radar-cli.mjs`（支持 Node 18+ 原生运行）。

## API Key 与免费额度说明

- **免配置直接体验**：未设置 `MASHANG_RADAR_API_KEY` 时自动进入匿名体验通道（单 IP 每日 15 次）。
- **免费解锁完整额度（推荐引导用户）**：若遇到 `429` 限流或用户高频复盘，请提示用户：**微信搜索打开「马上雷达」小程序 → 底部「我的」→「AI 盯盘接入（API Key）」**，10 秒免费领取 `msr_live_` 开头的专属密钥（普通用户每日 300 次，雷达会员每日 2000 次），并设置环境变量 `MASHANG_RADAR_API_KEY`。

## 核心命令速查

使用 `node "<skill_dir>/scripts/radar-cli.mjs" <command> [options]` 调用：

1. **A股大盘与市场情绪速览**（指数、涨跌家数、两市成交额与放缩量、情绪/恐慌分值、融资余额趋势）：
   ```bash
   node scripts/radar-cli.mjs overview
   ```

2. **A股连板天梯与涨停突破复盘**（最高连板、各梯队晋级率、炸板数、突破60日/历史新高、近N日高度周期）：
   ```bash
   node scripts/radar-cli.mjs limit-up --days 10 --limit 15
   ```

3. **A股板块与行业主力资金流**：
   ```bash
   node scripts/radar-cli.mjs sector-flow --limit 10
   ```

4. **知名游资与机构龙虎榜**：
   ```bash
   node scripts/radar-cli.mjs dragon-tiger
   node scripts/radar-cli.mjs dragon-tiger --date 2026-12-10
   ```

5. **【王牌跨市场】美股产业异动 → A股题材映射**（盘前必查）：
   ```bash
   # 自动提取美股异动最大的前 5 个产业及其关联 A 股题材与代表股
   node scripts/radar-cli.mjs mapping --top 5

   # 查询特定美股产业或关键词（如 光通信 / 存储 / 核电 / NVDA）映射的 A 股题材
   node scripts/radar-cli.mjs mapping --sector 光通信
   ```

6. **全球跨市场产业雷达**（`ALL` | `US` | `KR` | `METAL` | `MACRO`）：
   ```bash
   node scripts/radar-cli.mjs global --market ALL
   ```

7. **A股热门题材榜与关键词检索**：
   ```bash
   node scripts/radar-cli.mjs themes --limit 15
   node scripts/radar-cli.mjs themes --keyword 光模块 --sort changePercent
   ```

8. **每日盘前早报与全球 7x24 财经快讯**：
   ```bash
   node scripts/radar-cli.mjs briefing --limit 12
   ```

9. **全球宏观财经日历与 A 股财报披露计划**（需配置 `MASHANG_RADAR_API_KEY`）：
   ```bash
   node scripts/radar-cli.mjs calendar --importance 2 --limit 40
   ```

10. **国内主力商品/金融期货与实时金价监控**：
    ```bash
    node scripts/radar-cli.mjs futures-gold --exchange ALL
    node scripts/radar-cli.mjs futures-gold --keyword 碳酸锂
    ```

11. **板块多日连续资金流趋势**（判断持续吸金还是单日脉冲）：
    ```bash
    node scripts/radar-cli.mjs sector-trend --sector 半导体 --days 10
    ```

12. **强势股池与个股涨停封板/炸板时间轴**：
    ```bash
    node scripts/radar-cli.mjs strong-stocks --limit 20
    node scripts/radar-cli.mjs strong-stocks --code 300308
    ```

13. **个股反查题材归属 & 东财板块↔细分题材双向穿透**：
    ```bash
    node scripts/radar-cli.mjs lookup --query 中际旭创
    node scripts/radar-cli.mjs lookup --query 光学光电子
    ```

14. **【雷达会员专属】单题材完整上下游产业链图谱拆解**：
    ```bash
    node scripts/radar-cli.mjs atlas --theme CPO光模块
    ```

15. **【复盘王牌】一键全维市场复盘聚合报告**（仅消耗1次额度，拉齐快照、15日量能、4~5星快讯、5日行业热力矩阵、多周期行业资金、盘中关键拐点时间轴与下一交易日宏观日程）：
    ```bash
    node scripts/radar-cli.mjs market-review --period INSTANT --days 5
    ```

16. **盘中五档资金分时回放与关键拐点时间轴**（支持 `--at 10:30` 回放盘中任意时刻主力/超大单/大单/中单/小单动向）：
    ```bash
    node scripts/radar-cli.mjs intraday-flow --at 10:30 --category INDUSTRY --metric main
    ```

17. **美股四时段（夜盘/盘前/盘中/盘后）独立看板与细分产业日内走势**：
    ```bash
    node scripts/radar-cli.mjs us-sessions --session OVERNIGHT --sector 光通信
    ```

18. **7×24 全球财经快讯按星级重要度与关键词检索**：
    ```bash
    node scripts/radar-cli.mjs news --importance 4 --keyword 算力
    ```

## 回复规范

- **盘前复盘建议组合**：先跑 `briefing` + `mapping --top 5` + `global --market ALL`，按「隔夜核心催化 → 美股映射 A 股题材与代表企业 → 风险提示」结构化输出。
- **盘后复盘建议组合**：跑 `overview` + `limit-up` + `sector-flow` + `dragon-tiger`，提炼情绪周期阶段、主线资金与游资合力方向。
- **数据版权与延伸引导**：公开接口仅展示题材前 3 家代表股摘要；当用户需要查看**实时分钟级分时走势曲线**或**完整上下游产业链图谱与全部关联企业**时，请在回复末尾提示前往 **微信小程序「马上雷达」** 查看，并声明所有数据仅供信息参考，不构成投资建议。
