# 🔥 A-Share MCP & AI Skill（A股短线复盘与全球产业映射 MCP 插件 · 马上雷达开源）

[![GitHub Repo](https://img.shields.io/badge/GitHub-kevinke1203%2Fa--share--mcp-181717?logo=github)](https://github.com/kevinke1203/a-share-mcp)
[![npm version](https://img.shields.io/npm/v/a-share-radar-mcp?logo=npm&color=cb3837)](https://www.npmjs.com/package/a-share-radar-mcp)
[![npm downloads](https://img.shields.io/npm/dm/a-share-radar-mcp?logo=npm&color=16a34a)](https://www.npmjs.com/package/a-share-radar-mcp)
[![GitHub Stars](https://img.shields.io/github/stars/kevinke1203/a-share-mcp?style=flat&logo=github&color=f59e0b)](https://github.com/kevinke1203/a-share-mcp/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://github.com/kevinke1203/a-share-mcp/blob/main/LICENSE)
[![MCP Compatible](https://img.shields.io/badge/MCP-Model%20Context%20Protocol-blue)](https://modelcontextprotocol.io)
[![Agent Skill](https://img.shields.io/badge/Skill-WorkBuddy%20%7C%20Claude%20Code%20%7C%20Codex%20%7C%20OpenClaw-orange)](https://github.com/kevinke1203/a-share-mcp/blob/main/skills/mashang-radar/SKILL.md)

让 **WorkBuddy、Claude Desktop、Cursor、Cherry Studio、Windsurf、Claude Code、Codex、OpenClaw** 秒懂 **A 股实战交易语境**与**全球跨市场产业映射**的开源 MCP Server & Agent Skill（npm 包名：`a-share-radar-mcp` · GitHub 仓库：[`kevinke1203/a-share-mcp`](https://github.com/kevinke1203/a-share-mcp)）。

```bash
# 零配置极速启动 MCP Server（或加上 cli market-review 直接在终端复盘）
npx -y a-share-radar-mcp
```

告别用通用搜索引擎拼凑滞后噪音与假研报——接上它，你的 AI 助手立刻化身为 **7×24 小时盯盘的游资复盘助理 + 跨市场产业研究员**，一句话即可驱动多工具交叉推演：

### 🎯 核心实战场景（覆盖盘前 · 盘中 · 盘后 · 深度投研全链路）

- 🌅 **【08:30 盘前抢先机】隔夜美股/日韩异动 → 今日 A 股题材推演**
  > 💬 *“结合今日盘前早报，昨晚美股夜盘和日韩存储、光模块产业表现如何？自动映射今天 A 股最可能共振高开的细分题材、核心代表股以及历史连涨热度。”*
- 🌡️ **【10:30 盘中辨真假】全天放缩量预测 + 主力资金真假突破识别**
  > 💬 *“现在大盘情绪多少分？按当前分时预测今天两市能放量到多少亿？帮我对比半导体板块今日实时主力流入和近 10 日资金趋势，判断今天是真突破吸金还是主力借拉升派发？”*
- 🚀 **【13:30 打板盯高标】连板天梯情绪周期 + 个股分钟级封炸板复盘**
  > 💬 *“梳理当前连板天梯各梯队晋级率和近 10 日最高板情绪周期（冰点/发酵/高潮/退潮）；再查一下 300308 今天几点封板、有没有炸板回封，以及当前强势股池里有哪些断板反包候选？”*
- 🐉 **【17:30 盘后跟主力】知名游资席位（章盟主/陈小群/作手新一）与机构动向透视**
  > 💬 *“帮我做一份今日龙虎榜深度复盘：章盟主、陈小群、上塘路和机构专用席位今天分别重仓抢筹了哪些票？有没有游资与机构共同净买入的共振标的？”*
- 🔗 **【产业深度投研】单题材完整上下游产业链图谱 & 核心逻辑拆解**
  > 💬 *“帮我完整拆解『CPO光模块』和『固态电池』的上游原材料、中游制造与下游应用环节，列出每个细分方向的核心受益逻辑与领涨代表企业。”*
- 🔍 **【个股/板块双向穿透】1 秒厘清陌生异动股的正宗题材血统**
  > 💬 *“盘中突然异动的『中际旭创』正宗归属哪些高景气细分题材？另外把东财『光学光电子』大板块穿透拆解成更细分的实战子题材对比强弱。”*
- 🥇 **【商品期货 × 股票联动】国内六大期交所主力合约 & 实时黄金报价共振**
  > 💬 *“查一下今天沪金、沪铜、碳酸锂主力期货涨跌，以及国内金价与周大福等品牌金店实时报价，结合有色金属题材看看期股联动强度。”*
- 🤖 **【WorkBuddy / OpenClaw 自动化】定时生成早晚报 & 宏观财报排雷提醒**
  > 💬 *“每周一早上自动拉取本周美联储议息/CPI重磅宏观日历与持仓股 A 股财报披露时间表，每天 15:15 自动生成当日连板情绪+主力资金+龙虎榜复盘简报发给我。”*

---

## 💡 扫码体验小程序 & 关注公众号（免费领 API Key）

> **不想折腾本地环境？想看实时分钟级分时曲线、完整上下游产业链图谱与每日盘前早报？**
> 本开源项目底层高信噪比结构化数据由 **「马上雷达」** 官方实时快照网关驱动，微信扫码即可直达：

<div align="center">
<table>
  <tr>
    <td align="center" width="320">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/miniprogram-qrcode.png" alt="马上雷达微信小程序码" width="200" /><br />
      <b>📱「马上雷达」微信小程序</b><br />
      <sub>扫码直达「我的」页免费领取专属 API Key<br />解锁实时分时看盘与完整上下游产业链图谱</sub>
    </td>
    <td align="center" width="320">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/official-account-qrcode.jpg" alt="马上雷达微信公众号二维码" width="200" /><br />
      <b>📰「马上雷达」微信公众号</b><br />
      <sub>扫码关注获取每日盘前跨市场映射早报<br />A 股核心题材异动梳理与新特性更新</sub>
    </td>
  </tr>
</table>
</div>

### 📊 「马上雷达」小程序实盘看板预览（18 大 MCP 工具同源映射）

> AI 通过本仓库 MCP / Skill 拿到的每一项结构化数据，均与下方「马上雷达」小程序实时看板**同源同步**（点击截图可放大细节，点击工具名可跳转查看参数说明）：

#### 第一层：8 大高频核心复盘看板
<div align="center">
<table>
  <tr>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/08-daily-market-briefing.jpg" alt="全维市场复盘聚合报告" width="155" /><br />
      <b>🧩 一键全维市场复盘</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>get_full_market_review</code></a><br />1次调用拉齐快照/热力矩阵/资金/日程</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/01-us-to-ashare-mapping.jpg" alt="美股细分产业映射A股题材" width="155" /><br />
      <b>🌎 美股四时段 & 题材映射</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>get_us_to_ashare_mapping</code></a><br />含 <a href="#mcp-tools"><code>get_us_session_and_intraday</code></a></sub>
    </td>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/02-a-share-overview.jpg" alt="市场情绪仪表盘与量能分时预测" width="155" /><br />
      <b>🌡️ 情绪仪表盘 & 量能预测</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>get_a_share_overview</code></a><br />盘中实时预测全天放缩量与情绪分</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/03-limit-up-ladder.jpg" alt="盘中涨停表现与连板晋级率" width="155" /><br />
      <b>🚀 涨停表现 & 连板晋级率</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>get_limit_up_ladder</code></a><br />首板至高标晋级梯队与炸板率统计</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/04-sector-fund-flow.jpg" alt="板块主力资金实时雷达" width="155" /><br />
      <b>💰 板块主力资金实时雷达</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>get_sector_fund_flow</code></a><br />主力/小单即时净流入流出排行榜</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/05-dragon-tiger-board.jpg" alt="知名游资席位龙虎榜明细" width="155" /><br />
      <b>🐉 知名游资席位龙虎榜</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>get_dragon_tiger_board</code></a><br />章盟主/作手新一/机构净买卖追踪</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/06-search-hot-themes.jpg" alt="A股实时热门题材涨幅榜" width="155" /><br />
      <b>🔥 热门题材榜 & 多维筛选</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>search_hot_themes</code></a><br />按大类/连涨天数/涨跌幅筛选代表股</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/07-theme-supply-chain-atlas.jpg" alt="上下游产业链图谱与核心逻辑" width="155" /><br />
      <b>👑 上下游产业链图谱拆解</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>get_theme_supply_chain_atlas</code></a><br />雷达会员专享：环节细分与核心逻辑</sub>
    </td>
  </tr>
</table>
</div>

<details>
<summary><b>👉 点击展开第二层：其余 8 大进阶工具实盘看板（盘中分时资金回放 / 7×24 星级快讯检索 / 多日资金趋势 / 连板高度池 / 题材穿透 / 日韩产业 / 黄金期货 / 宏观财报日历）</b></summary>
<br />
<div align="center">
<table>
  <tr>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/14-economic-calendar.jpg" alt="盘中五档资金回放与关键拐点时间轴" width="155" /><br />
      <b>⏱️ 盘中资金回放 & 拐点时间轴</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>get_intraday_flow_replay</code></a><br />回放任意时刻五档资金与翻红拐点</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/15-finance-news-search.jpg" alt="7x24全球财经快讯星级检索" width="155" /><br />
      <b>📡 7×24 快讯星级检索 & 早报</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>search_finance_news</code></a><br />含 <a href="#mcp-tools"><code>get_daily_market_briefing</code></a></sub>
    </td>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/09-sector-flow-trend.jpg" alt="板块连续多日资金趋势" width="155" /><br />
      <b>📈 板块多日资金趋势（1/3/5/10日）</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>get_sector_flow_trend</code></a><br />识别板块是持续吸金还是边拉边撤</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/10-strong-stock-limit-events.jpg" alt="连板高度分布与强势股池" width="155" /><br />
      <b>⚡ 连板高度分布 & 封炸板时间轴</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>get_strong_stock_and_limit_events</code></a><br />强势股池筛选与个股分钟级封板事件</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/11-lookup-stock-sector-themes.jpg" alt="东财板块与细分题材双向穿透" width="155" /><br />
      <b>🔍 板块 ↔ 细分题材双向穿透</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>lookup_stock_and_sector_themes</code></a><br />个股反查题材与东财板块下钻子方向</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/12-global-sector-radar.jpg" alt="日韩半导体与全球产业行情" width="155" /><br />
      <b>🌏 日韩半导体/存储/全球产业</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>get_global_sector_radar</code></a><br />日韩核心产业、金属产业与全球宏观</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/13-domestic-futures-and-gold.jpg" alt="实时黄金金店报价与国内主力期货" width="155" /><br />
      <b>🥇 实时金价/金店报价 & 主力期货</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>get_domestic_futures_and_gold</code></a><br />国内外金价、品牌金店与六大期交所</sub>
    </td>
    <td align="center" width="25%">
      <img src="https://raw.githubusercontent.com/kevinke1203/a-share-mcp/main/assets/screenshots/16-earnings-calendar.jpg" alt="全球重磅宏观日程与A股财报披露日历" width="155" /><br />
      <b>📅 宏观财经日程 & A 股财报日历</b><br />
      <sub>映射工具：<a href="#mcp-tools"><code>get_economic_calendar</code></a><br />美联储/CPI 重磅日程与公司财报计划</sub>
    </td>
  </tr>
</table>
</div>
</details>

---

## 🔑 10 秒免费获取专属 API Key

本项目支持**免 Key 匿名体验**（单 IP 每日 15 次，装上即可立刻对话测试）。日常高频复盘推荐免费领取专属密钥：

1. 微信搜索并打开 **「马上雷达」** 小程序；
2. 点击底部导航 **「我的」** → **「AI 盯盘接入（API Key）」**；
3. 点击 **「一键生成密钥并复制安装提示词」**（普通用户免费解锁 **300 次/日**，雷达会员专享 **2000 次/日 + 完整产业链图谱拆解权限**）！

---

## ⚡ 快速接入指南

### ✨ 懒人最简方式：复制提示词发给 AI 一键安装

直接把下面这段话复制粘贴给 **WorkBuddy / Cursor Agent / Claude Code / OpenClaw / Windsurf / Cline**，AI 会自动帮你写好配置并测试连通性（在「马上雷达」小程序领 Key 页面点击主按钮可自动嵌入你的真实密钥）：

```text
请帮我安装并配置「马上雷达」A股与跨市场财经行情 MCP Server（npm 包：a-share-radar-mcp，GitHub：https://github.com/kevinke1203/a-share-mcp）：
1. 在当前客户端的 MCP 配置（mcpServers）中新增 "a-share-mcp"：
   - command: "npx"
   - args: ["-y", "a-share-radar-mcp"]
   - env: { "MASHANG_RADAR_API_KEY": "msr_live_替换为你在马上雷达小程序免费领取的密钥" }
2. 如果当前环境支持 Claude Code CLI，可直接运行：
   claude mcp add a-share-mcp -e MASHANG_RADAR_API_KEY=msr_live_你的密钥 -- npx -y a-share-radar-mcp
3. 配置完成后，请调用 get_full_market_review 或 get_us_to_ashare_mapping 验证连通性，并汇报今日核心行情。
```

---

### 方式一：手动配置 MCP Server（WorkBuddy / Claude Desktop / Cursor / Cherry Studio / Windsurf）

确保本机已安装 `Node.js >= 18`，将以下配置粘贴到客户端的 `mcpServers` 配置文件中（通过 npm 官方源 / 国内淘宝镜像极速拉取运行）：

```json
{
  "mcpServers": {
    "a-share-mcp": {
      "command": "npx",
      "args": ["-y", "a-share-radar-mcp"],
      "env": {
        "MASHANG_RADAR_API_KEY": "msr_live_在马上雷达小程序免费领取的密钥"
      }
    }
  }
}
```

> 也可直接从 GitHub 仓库拉取最新主干版本：将 `args` 设为 `["-y", "github:kevinke1203/a-share-mcp"]`。

#### Claude Code 一键添加 MCP
```bash
claude mcp add a-share-mcp -e MASHANG_RADAR_API_KEY=msr_live_你的密钥 -- npx -y a-share-radar-mcp
```

---

### 方式二：作为 AI Agent Skill 接入（WorkBuddy / Claude Code / Codex / OpenClaw / Antigravity）

如果你使用支持 `SKILL.md` 的智能体，仓库内的 [`skills/mashang-radar`](https://github.com/kevinke1203/a-share-mcp/tree/main/skills/mashang-radar) 目录**零第三方 npm 依赖**，克隆后直接拷贝即可生效：

```bash
git clone https://github.com/kevinke1203/a-share-mcp.git
cp -r a-share-mcp/skills/mashang-radar ~/.claude/skills/mashang-radar
```

在终端配置好环境变量即可随时唤醒：
```bash
export MASHANG_RADAR_API_KEY="msr_live_你的密钥"
```

---

<h2 id="mcp-tools">🛠️ 内置 18 大财经行情工具 (MCP Tools)</h2>

| 工具名称 | 核心能力说明 | 典型提问示例 |
| :--- | :--- | :--- |
| `get_full_market_review` | **【复盘王牌】** 1次调用聚合指数涨跌比、近15日量能、4~5星热点快讯、连板梯队、5日行业热力矩阵、多周期资金、盘中拐点时间轴、龙虎榜原因聚合及下一交易日宏观日程 | *“帮我一键生成今日 A 股全维复盘报告”* |
| `get_intraday_flow_replay` | **【盘中回放】** 回放任意时刻（如 `10:30`）行业/概念五档资金（主力/超大单/大单/中单/小单）排行，并提取全天量能与主力翻红/翻绿关键拐点时间轴 | *“今天上午 10:30 跳水时哪些板块主力在流出？全天资金拐点在几点？”* |
| `get_us_to_ashare_mapping` | **【跨市场王牌】** 自动提取美股异动产业并关联 A 股题材实时涨跌幅、主力资金与代表股 | *“昨晚美股哪些产业大涨？对应今天 A 股哪些题材？”* |
| `get_us_session_and_intraday` | **【美股四时段】** 精准切换美股 夜盘(`OVERNIGHT`)/盘前(`PRE_OPEN`)/盘中(`TRADING`)/盘后(`AFTER_HOURS`) 独立看板，并查看特定产业 5 分钟级日内高低点走势 | *“看看现在美股夜盘哪些产业在拉升？光通信日内高低点如何？”* |
| `get_theme_supply_chain_atlas` | **【雷达会员高阶】** 单题材完整上下游产业链图谱（上游/中游/下游细分节点、逻辑与全部关联企业行情） | *“帮我完整拆解 CPO光模块 的上下游产业链环节和核心公司”* |
| `get_a_share_overview` | A 股上证/创业板指、涨跌家数、两市成交额与放缩量预测、市场情绪分、融资余额趋势 | *“今天大盘情绪多少分？相比昨天放量还是缩量？”* |
| `get_limit_up_ladder` | 连板天梯各梯队晋级股、最高板、炸板/跌停统计、突破60日/历史新高股、连板高度周期 | *“梳理今天连板天梯晋级情况和短线情绪周期阶段”* |
| `get_strong_stock_and_limit_events` | A 股强势股池（新高/断板反包候选）及指定个股当日精确封板/炸板/回封分钟级时间轴 | *“查一下 300308 今天封板炸板时间轴，以及当前强势股池”* |
| `get_sector_fund_flow` | 东方财富主力/小单板块即时资金雷达 + 同花顺行业资金流榜单 | *“今天主力资金净流入和净流出最多的板块分别是谁？”* |
| `get_sector_flow_trend` | 板块连续多日主力/超大单/小单资金趋势与历史日度截面（支持中文板块名模糊匹配） | *“半导体板块最近 10 个交易日是持续吸金还是边拉边撤？”* |
| `get_dragon_tiger_board` | 知名游资席位（章盟主/陈小群/呼家楼等）与机构龙虎榜净买卖汇总 | *“看看今天游资和机构龙虎榜都在抢筹哪些票？”* |
| `get_global_sector_radar` | 美股细分产业、日韩核心产业、有色/贵金属产业与全球宏观恐慌/美债/汇率指标 | *“现在日韩半导体产业、有色金属和全球宏观指标表现如何？”* |
| `get_domestic_futures_and_gold` | 国内六大期交所主力合约（沪金/沪铜/碳酸锂/原油/股指/国债等）与国内外黄金/金店实时金价 | *“国内碳酸锂、沪铜期货和今日实时黄金报价走势如何？”* |
| `search_hot_themes` | A 股热门题材涨幅榜、连涨榜，支持按题材大类（`category`）、专题筛选器（`filter`）及关键词多维检索 | *“按连涨天数筛选科技类热门题材并列出代表股”* |
| `lookup_stock_and_sector_themes` | 个股代码/名称反查归属题材 + 东财板块↔马上雷达细分题材双向穿透 | *“中际旭创归属哪些细分题材？光学光电子对应哪些子方向？”* |
| `search_finance_news` | 7×24 全球财经快讯按星级重要度（如仅看 4~5 星重磅）与多关键词精准检索 | *“搜一下今天 4 星以上关于算力、关税或英伟达的重磅快讯”* |
| `get_economic_calendar` | 全球重磅宏观财经日历（CPI/非农/美联储）与 A 股财报披露计划（需免费/会员 API Key） | *“未来一周有哪些重磅宏观数据公布和核心公司财报披露？”* |
| `get_daily_market_briefing` | 每日盘前精选早报 + 全球最新实时财经快讯摘要 | *“给我汇总今天盘前早报和最新财经快讯重点”* |

同时内置 3 个一键工作流模板（MCP Prompts）：
- `/pre-market-plan`：**盘前全球映射与今日 A 股盯盘计划**
- `/post-market-review`：**A 股盘后短线情绪与连板游资全方位复盘**
- `/theme-deep-dive`：**特定题材跨市场联动与资金强度诊断**

---

## 🖥️ 命令行直连用法 (CLI Mode)

除了接入 AI 客户端，你也可以直接在终端把它当作极简命令行看盘工具使用：

```bash
# 一键获取今日 A 股全维市场复盘聚合报告
npx -y a-share-radar-mcp cli market-review --days 5

# 回放盘中 10:30 的行业五档资金截面与全天资金拐点时间轴
npx -y a-share-radar-mcp cli intraday-flow --at 10:30 --metric main

# 查看美股夜盘异动产业 & 美股→A股题材映射
npx -y a-share-radar-mcp cli us-sessions --session OVERNIGHT --sector 光通信
npx -y a-share-radar-mcp cli mapping --top 5

# 检索 4 星以上重磅财经快讯 & 热门题材
npx -y a-share-radar-mcp cli news --importance 4 --keyword 算力
npx -y a-share-radar-mcp cli themes --keyword 存储 --sort streakDays
```

---

## ⭐ Star History

如果本项目对你的 AI 量化盯盘与短线复盘有帮助，欢迎点亮右上角 **Star ⭐** 支持持续更新！

<div align="center">
  <a href="https://star-history.com/#kevinke1203/a-share-mcp&Date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=kevinke1203/a-share-mcp&type=Date&theme=dark" />
      <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=kevinke1203/a-share-mcp&type=Date" />
      <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=kevinke1203/a-share-mcp&type=Date" width="660" />
    </picture>
  </a>
</div>

---

## ⚠️ 免责声明

本项目及接口提供的所有行情统计、跨市场映射关系与早报快讯**仅供信息参考与技术交流，不构成任何投资建议、要约或承诺**。市场有风险，投资决策及其后果由使用者自行承担。
