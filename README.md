# 🔥 A-Share MCP & AI Skill（A股短线复盘与全球产业映射 MCP 插件 · 马上雷达开源）

[![GitHub Repo](https://img.shields.io/badge/GitHub-kevinke1203%2Fa--share--mcp-181717?logo=github)](https://github.com/kevinke1203/a-share-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![MCP Compatible](https://img.shields.io/badge/MCP-Model%20Context%20Protocol-blue)](https://modelcontextprotocol.io)
[![Agent Skill](https://img.shields.io/badge/Skill-Claude%20Code%20%7C%20Codex%20%7C%20OpenClaw-orange)](./skills/mashang-radar/SKILL.md)

让 **Claude Desktop、Cursor、Cherry Studio、Windsurf、Claude Code、Codex、OpenClaw** 秒懂 **A 股交易语境**与**全球跨市场产业映射**的开源 MCP Server & Agent Skill。

不再用通用搜索引擎拼凑滞后资讯，一句话即可在 AI 中完成：
- 🌎 **美股产业异动 → A 股题材映射**：*“昨晚美股领涨的细分产业有哪些？映射今天 A 股哪些题材与代表股？”*
- 🚀 **短线情绪、连板天梯 & 封板时间轴**：*“今天最高连板标杆是谁？300308 几点封板炸板？近10日连板情绪周期在什么阶段？”*
- 💰 **多日板块资金雷达 & 游资龙虎榜**：*“半导体板块最近10天是持续吸金还是边拉边撤？今天章盟主、陈小群和机构席位买了什么？”*
- 🥇 **国内主力期货、实时金价 & 宏观财报日历**：*“国内碳酸锂、沪铜期货和实时金价如何？本周有哪些重磅宏观数据与 A 股财报披露？”*
- 🔗 **完整上下游产业链拆解**：*“帮我拆解 CPO光模块 / 固态电池 的上下游产业链环节与关联公司行情。”*

---

## 💡 扫码体验小程序 & 关注公众号（免费领 API Key）

> **不想折腾本地环境？想看实时分钟级分时曲线、完整上下游产业链图谱与每日盘前早报？**
> 本开源项目底层高信噪比结构化数据由 **「马上雷达」** 官方实时快照网关驱动，微信扫码即可直达：

<div align="center">
<table>
  <tr>
    <td align="center" width="320">
      <img src="./assets/miniprogram-qrcode.png" alt="马上雷达微信小程序码" width="200" /><br />
      <b>📱「马上雷达」微信小程序</b><br />
      <sub>扫码直达「我的」页免费领取专属 API Key<br />解锁实时分时看盘与完整上下游产业链图谱</sub>
    </td>
    <td align="center" width="320">
      <img src="./assets/official-account-qrcode.jpg" alt="马上雷达微信公众号二维码" width="200" /><br />
      <b>📰「马上雷达」微信公众号</b><br />
      <sub>扫码关注获取每日盘前跨市场映射早报<br />A 股核心题材异动梳理与新特性更新</sub>
    </td>
  </tr>
</table>
</div>

### 📊 「马上雷达」小程序实盘看板预览（MCP 同源数据底座）

> AI 通过本仓库 MCP / Skill 获取到的结构化行情，与下方小程序实时看板**同源同步**（点击任意截图可放大查看高清细节）：

<div align="center">
<table>
  <tr>
    <td align="center" width="25%">
      <img src="./assets/screenshots/01-sentiment-volume.jpg" alt="市场情绪与量能预测" width="185" /><br />
      <b>情绪仪表盘 & 量能分时预测</b><br />
      <sub><code>get_a_share_overview</code></sub>
    </td>
    <td align="center" width="25%">
      <img src="./assets/screenshots/02-sector-radar.jpg" alt="板块主力资金雷达" width="185" /><br />
      <b>板块主力资金实时雷达</b><br />
      <sub><code>get_sector_fund_flow</code></sub>
    </td>
    <td align="center" width="25%">
      <img src="./assets/screenshots/03-dragon-tiger.jpg" alt="知名游资龙虎榜明细" width="185" /><br />
      <b>知名游资席位龙虎榜明细</b><br />
      <sub><code>get_dragon_tiger_board</code></sub>
    </td>
    <td align="center" width="25%">
      <img src="./assets/screenshots/04-limit-up-overview.jpg" alt="盘中涨停与连板晋级" width="185" /><br />
      <b>盘中涨停表现 & 连板晋级率</b><br />
      <sub><code>get_limit_up_ladder</code></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="25%">
      <img src="./assets/screenshots/05-us-sector-strength.jpg" alt="美股细分产业强度" width="185" /><br />
      <b>美股细分产业强度 & 弹幕</b><br />
      <sub><code>get_us_to_ashare_mapping</code></sub>
    </td>
    <td align="center" width="25%">
      <img src="./assets/screenshots/06-theme-ranking.jpg" alt="A股实时题材涨幅榜" width="185" /><br />
      <b>A 股实时热门题材涨幅榜</b><br />
      <sub><code>search_hot_themes</code></sub>
    </td>
    <td align="center" width="25%">
      <img src="./assets/screenshots/07-supply-chain-atlas.jpg" alt="上下游产业链图谱" width="185" /><br />
      <b>上下游产业链图谱与核心逻辑</b><br />
      <sub><code>get_theme_supply_chain_atlas</code></sub>
    </td>
    <td align="center" width="25%">
      <img src="./assets/screenshots/08-market-review.jpg" alt="全维市场复盘与热点快讯" width="185" /><br />
      <b>盘后复盘 & 四星五星快讯</b><br />
      <sub><code>get_daily_market_briefing</code></sub>
    </td>
  </tr>
</table>
</div>

<details>
<summary><b>👉 点击展开更多特色看板（全球股指地图 / 日韩核心产业 / 实时金价期货 / 盘中时间轴与宏观日历）</b></summary>
<br />
<div align="center">
<table>
  <tr>
    <td align="center" width="25%">
      <img src="./assets/screenshots/09-global-indices-news.jpg" alt="全球财经股指与7x24快讯" width="185" /><br />
      <b>全球财经股指 & 7x24 快讯</b><br />
      <sub><code>get_daily_market_briefing</code></sub>
    </td>
    <td align="center" width="25%">
      <img src="./assets/screenshots/10-kr-jp-sectors.jpg" alt="日韩产业行情" width="185" /><br />
      <b>日韩半导体/存储/汽车产业</b><br />
      <sub><code>get_global_sector_radar</code></sub>
    </td>
    <td align="center" width="25%">
      <img src="./assets/screenshots/11-gold-commodities.jpg" alt="国内外金价与实物黄金" width="185" /><br />
      <b>实时黄金/金店报价 & 主力期货</b><br />
      <sub><code>get_domestic_futures_and_gold</code></sub>
    </td>
    <td align="center" width="25%">
      <img src="./assets/screenshots/12-timeline-calendar.jpg" alt="盘中关键时间轴与全球财经日历" width="185" /><br />
      <b>盘中资金时间轴 & 宏观日历</b><br />
      <sub><code>get_economic_calendar</code></sub>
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

直接把下面这段话复制粘贴给 **Cursor Agent / Claude Code / OpenClaw / Windsurf / Cline**，AI 会自动帮你写好配置并测试连通性（在「马上雷达」小程序领 Key 页面点击主按钮可自动嵌入你的真实密钥）：

```text
请帮我安装并配置「马上雷达」A股与跨市场财经行情 MCP Server（GitHub 仓库：https://github.com/kevinke1203/a-share-mcp）：
1. 在当前客户端的 MCP 配置（mcpServers）中新增 "a-share-mcp"：
   - command: "npx"
   - args: ["-y", "github:kevinke1203/a-share-mcp"]
   - env: { "MASHANG_RADAR_API_KEY": "msr_live_替换为你在马上雷达小程序免费领取的密钥" }
2. 如果当前环境支持 Claude Code CLI，可直接运行：
   claude mcp add a-share-mcp -e MASHANG_RADAR_API_KEY=msr_live_你的密钥 -- npx -y github:kevinke1203/a-share-mcp
3. 配置完成后，请调用 get_us_to_ashare_mapping 或 get_a_share_overview 验证连通性，并汇报今日核心行情。
```

---

### 方式一：手动配置 MCP Server（Claude Desktop / Cursor / Cherry Studio / Windsurf）

确保本机已安装 `Node.js >= 18`，将以下配置粘贴到客户端的 `mcpServers` 配置文件中（直接通过 GitHub 官方 `npx` 零克隆一键运行）：

```json
{
  "mcpServers": {
    "a-share-mcp": {
      "command": "npx",
      "args": ["-y", "github:kevinke1203/a-share-mcp"],
      "env": {
        "MASHANG_RADAR_API_KEY": "msr_live_在马上雷达小程序免费领取的密钥"
      }
    }
  }
}
```

> 若已安装 npm 包 `a-share-radar-mcp`，也可将 `args` 设为 `["-y", "a-share-radar-mcp"]`。

#### Claude Code 一键添加 MCP
```bash
claude mcp add a-share-mcp -e MASHANG_RADAR_API_KEY=msr_live_你的密钥 -- npx -y github:kevinke1203/a-share-mcp
```

---

### 方式二：作为 AI Agent Skill 接入（Claude Code / Codex / OpenClaw / Antigravity）

如果你使用支持 `SKILL.md` 的智能体，仓库内的 [`skills/mashang-radar`](./skills/mashang-radar) 目录**零第三方 npm 依赖**，克隆后直接拷贝即可生效：

```bash
git clone https://github.com/kevinke1203/a-share-mcp.git
cp -r a-share-mcp/skills/mashang-radar ~/.claude/skills/mashang-radar
```

在终端配置好环境变量即可随时唤醒：
```bash
export MASHANG_RADAR_API_KEY="msr_live_你的密钥"
```

---

## 🛠️ 内置 14 大财经行情工具 (MCP Tools)

| 工具名称 | 核心能力说明 | 典型提问示例 |
| :--- | :--- | :--- |
| `get_us_to_ashare_mapping` | **【跨市场王牌】** 自动提取美股异动产业并关联 A 股题材实时涨跌幅、主力资金与代表股 | *“昨晚美股哪些产业大涨？对应今天 A 股哪些题材？”* |
| `get_theme_supply_chain_atlas` | **【雷达会员高阶】** 单题材完整上下游产业链图谱（上游/中游/下游细分节点、逻辑与全部关联企业行情） | *“帮我完整拆解 CPO光模块 的上下游产业链环节和核心公司”* |
| `get_a_share_overview` | A 股上证/创业板指、涨跌家数、两市成交额与放缩量预测、市场情绪分、融资余额趋势 | *“今天大盘情绪多少分？相比昨天放量还是缩量？”* |
| `get_limit_up_ladder` | 连板天梯各梯队晋级股、最高板、炸板/跌停统计、突破60日/历史新高股、连板高度周期 | *“梳理今天连板天梯晋级情况和短线情绪周期阶段”* |
| `get_strong_stock_and_limit_events` | A 股强势股池（新高/断板反包候选）及指定个股当日精确封板/炸板/回封分钟级时间轴 | *“查一下 300308 今天封板炸板时间轴，以及当前强势股池”* |
| `get_sector_fund_flow` | 东方财富主力/小单板块即时资金雷达 + 同花顺行业资金流榜单 | *“今天主力资金净流入和净流出最多的板块分别是谁？”* |
| `get_sector_flow_trend` | 板块连续多日主力/超大单/小单资金趋势与历史日度截面（支持中文板块名模糊匹配） | *“半导体板块最近 10 个交易日是持续吸金还是边拉边撤？”* |
| `get_dragon_tiger_board` | 知名游资席位（章盟主/陈小群/呼家楼等）与机构龙虎榜净买卖汇总 | *“看看今天游资和机构龙虎榜都在抢筹哪些票？”* |
| `get_global_sector_radar` | 美股细分产业（含夜盘/盘前/盘后状态与连涨天数）、日韩产业、有色金属与全球宏观 | *“现在美股夜盘/盘前以及日韩半导体产业表现如何？”* |
| `get_domestic_futures_and_gold` | 国内六大期交所主力合约（沪金/沪铜/碳酸锂/原油/股指/国债等）与国内外黄金/金店实时金价 | *“国内碳酸锂、沪铜期货和今日实时黄金报价走势如何？”* |
| `search_hot_themes` | A 股热门题材涨幅榜、连涨榜及题材/公司关键词搜索（含前3家代表企业摘要） | *“搜一下光模块或核电相关题材今天的涨幅和代表股”* |
| `lookup_stock_and_sector_themes` | 个股代码/名称反查归属题材 + 东财板块↔马上雷达细分题材双向穿透 | *“中际旭创归属哪些细分题材？光学光电子对应哪些子方向？”* |
| `get_economic_calendar` | 全球重磅宏观财经日历（CPI/非农/美联储）与 A 股财报披露计划（需免费/会员 API Key） | *“未来一周有哪些重磅宏观数据公布和核心公司财报披露？”* |
| `get_daily_market_briefing` | 每日盘前精选早报 + 全球 7x24 实时重要财经快讯 | *“给我汇总今天盘前早报和最新财经快讯重点”* |

同时内置 3 个一键工作流模板（MCP Prompts）：
- `/pre-market-plan`：**盘前全球映射与今日 A 股盯盘计划**
- `/post-market-review`：**A 股盘后短线情绪与连板游资全方位复盘**
- `/theme-deep-dive`：**特定题材跨市场联动与资金强度诊断**

---

## 🖥️ 命令行直连用法 (CLI Mode)

除了接入 AI 客户端，你也可以直接在终端把它当作极简命令行看盘工具使用：

```bash
# 查看美股异动产业 → A股题材映射
npx -y github:kevinke1203/a-share-mcp cli mapping --top 5

# 查看今日连板天梯
npx -y github:kevinke1203/a-share-mcp cli limit-up

# 搜索热门题材
npx -y github:kevinke1203/a-share-mcp cli themes --keyword 存储
```

---

## ⚠️ 免责声明

本项目及接口提供的所有行情统计、跨市场映射关系与早报快讯**仅供信息参考与技术交流，不构成任何投资建议、要约或承诺**。市场有风险，投资决策及其后果由使用者自行承担。
