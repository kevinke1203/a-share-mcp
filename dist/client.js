import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
export const PACKAGE_VERSION = (() => {
    try {
        const pkg = require("../package.json");
        return pkg.version || "0.1.3";
    }
    catch {
        return "0.1.3";
    }
})();
export class RadarApiError extends Error {
    statusCode;
    businessCode;
    retryAfterSeconds;
    constructor(message, statusCode = 500, businessCode = -1, retryAfterSeconds) {
        super(message);
        this.name = "RadarApiError";
        this.statusCode = statusCode;
        this.businessCode = businessCode;
        this.retryAfterSeconds = retryAfterSeconds;
    }
}
export class MashangRadarClient {
    baseUrl;
    apiKey;
    timeoutMs;
    fetchImpl;
    constructor(options = {}) {
        const rawBase = options.baseUrl ||
            process.env.MASHANG_RADAR_BASE_URL ||
            "https://www.mashangoffer.com";
        this.baseUrl = rawBase.replace(/\/+$/, "");
        this.apiKey = (options.apiKey ??
            process.env.MASHANG_RADAR_API_KEY ??
            "").trim();
        this.timeoutMs = options.timeoutMs ?? 15_000;
        this.fetchImpl = options.fetchImpl ?? globalThis.fetch;
    }
    async get(endpointPath, query = {}) {
        const normalizedPath = endpointPath.startsWith("/")
            ? endpointPath
            : `/${endpointPath}`;
        const apiPrefix = this.baseUrl.endsWith("/api") ? "" : "/api";
        const url = new URL(`${this.baseUrl}${apiPrefix}/open/v1${normalizedPath}`);
        for (const [k, v] of Object.entries(query)) {
            if (v !== undefined && v !== null && String(v).trim() !== "") {
                url.searchParams.set(k, String(v));
            }
        }
        const headers = {
            Accept: "application/json",
            "User-Agent": `a-share-mcp/${PACKAGE_VERSION}`,
        };
        if (this.apiKey) {
            headers["X-Radar-Key"] = this.apiKey;
        }
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), this.timeoutMs);
        let response;
        try {
            response = await this.fetchImpl(url.toString(), {
                method: "GET",
                headers,
                signal: controller.signal,
            });
        }
        catch (err) {
            const reason = err instanceof Error ? err.message : String(err);
            throw new RadarApiError(`请求马上雷达行情网关超时或网络异常 (${reason})。实时盯盘可直接打开微信小程序「马上雷达」。`, 503);
        }
        finally {
            clearTimeout(timer);
        }
        let payload = null;
        try {
            payload = (await response.json());
        }
        catch {
            throw new RadarApiError(`行情服务返回非 JSON 响应 (HTTP ${response.status})`, response.status);
        }
        if (!response.ok || !payload || payload.code !== 0 || !payload.data) {
            const serverMsg = payload?.msg || `HTTP ${response.status}`;
            const retryAfterRaw = response.headers?.get("Retry-After");
            const retryAfterSec = retryAfterRaw && /^\d+$/.test(retryAfterRaw.trim())
                ? Number.parseInt(retryAfterRaw.trim(), 10)
                : undefined;
            if (response.status === 429 && retryAfterSec !== undefined) {
                throw new RadarApiError(`${serverMsg}\n\n⏳ 建议等待约 ${retryAfterSec} 秒后再发起查询（突发限流不会扣除当日额度）。`, response.status, payload?.code ?? response.status, retryAfterSec);
            }
            if (response.status === 401 || response.status === 429) {
                throw new RadarApiError(`${serverMsg}\n\n👉 解决方案：微信搜索打开「马上雷达」小程序 → 底部「我的」→「AI 盯盘接入（API Key）」，10 秒免费生成专属密钥并配置环境变量 MASHANG_RADAR_API_KEY。`, response.status, payload?.code ?? response.status);
            }
            throw new RadarApiError(`查询失败：${serverMsg}`, response.status, payload?.code ?? -1);
        }
        return payload.data;
    }
}
export function compactValue(value) {
    if (value === null || value === undefined) {
        return undefined;
    }
    if (typeof value === "string") {
        return value === "" ? undefined : value;
    }
    if (Array.isArray(value)) {
        const compacted = value
            .map((item) => compactValue(item))
            .filter((item) => item !== undefined);
        return compacted.length === 0 ? undefined : compacted;
    }
    if (typeof value === "object") {
        const out = {};
        for (const [k, v] of Object.entries(value)) {
            const cv = compactValue(v);
            if (cv !== undefined) {
                out[k] = cv;
            }
        }
        return Object.keys(out).length === 0 ? undefined : out;
    }
    return value;
}
function formatMetaFooter(meta) {
    const lines = [
        `---`,
        `来源: ${meta.source} | 通道: ${meta.tier} (剩余 ${meta.dailyRemaining}/${meta.dailyQuota}) | 延伸: ${meta.miniProgram}`,
    ];
    if (meta.notice) {
        lines.push(`提示: ${meta.notice}`);
    }
    return lines;
}
export function formatEnvelopeForLlm(title, envelope, options = {}) {
    if (options.rawJson) {
        return JSON.stringify(envelope, null, 2);
    }
    const compacted = compactValue(envelope.data) ?? {};
    const lines = [
        `# ${title}`,
        "```json",
        JSON.stringify(compacted),
        "```",
        ...formatMetaFooter(envelope.meta),
    ];
    return lines.join("\n");
}
function fmtSigned(val, digits = 2, suffix = "") {
    if (typeof val !== "number" || !Number.isFinite(val))
        return "-";
    const sign = val > 0 ? "+" : "";
    return `${sign}${val.toFixed(digits)}${suffix}`;
}
function fmtNum(val, digits = 2, suffix = "") {
    if (typeof val !== "number" || !Number.isFinite(val))
        return "-";
    return `${val.toFixed(digits)}${suffix}`;
}
export function formatStockTableForLlm(title, envelope, options = {}) {
    if (options.rawJson) {
        return JSON.stringify(envelope, null, 2);
    }
    const data = envelope.data || {};
    if (data.available === false || !Array.isArray(data.items)) {
        return formatEnvelopeForLlm(title, envelope, options);
    }
    const metaParts = [];
    if (data.tradeDate)
        metaParts.push(`交易日:${data.tradeDate}`);
    if (data.quoteStatus)
        metaParts.push(`状态:${data.quoteStatus}`);
    if (data.quoteUpdatedAt)
        metaParts.push(`行情:${data.quoteUpdatedAt}`);
    if (data.fundFlowUpdatedAt)
        metaParts.push(`资金:${data.fundFlowUpdatedAt}`);
    if (typeof data.totalMatched === "number") {
        metaParts.push(`命中:${data.returnedCount ?? data.items.length}/${data.totalMatched}`);
    }
    else if (typeof data.matchedCount === "number") {
        metaParts.push(`命中:${data.matchedCount}`);
    }
    if (Array.isArray(data.matchedThemes) && data.matchedThemes.length > 0) {
        metaParts.push(`题材范围:${data.matchedThemes.join("/")}`);
    }
    const lines = [`# ${title}`];
    if (metaParts.length > 0) {
        lines.push(metaParts.join(" | "));
    }
    const items = data.items;
    if (items.length === 0) {
        lines.push("未筛选到符合条件的标的。");
    }
    else {
        lines.push("|代码|名称|现价|涨跌%|振幅%|成交(亿)|主力净流(万)|主力占比%|题材|");
        lines.push("|---|---|---:|---:|---:|---:|---:|---:|---|");
        for (const s of items) {
            const themes = Array.isArray(s.themes) ? s.themes.join("/") : "-";
            lines.push(`|${s.code ?? "-"}|${s.name ?? "-"}|${fmtNum(s.price, 2)}|${fmtSigned(s.changePercent, 2, "%")}|${fmtNum(s.amplitudePercent, 2, "%")}|${fmtNum(s.amountYi, 2)}|${fmtSigned(s.mainNetInflowWan, 1)}|${fmtSigned(s.mainNetInflowRatio, 2, "%")}|${themes}|`);
        }
    }
    if (Array.isArray(data.unmatchedQueries) && data.unmatchedQueries.length > 0) {
        lines.push(`未命中: ${data.unmatchedQueries.join(", ")}`);
    }
    if (data.truncated === true && typeof data.maxBatchSize === "number") {
        lines.push(`截断提示: 单次最多查 ${data.maxBatchSize} 只，已自动截取前 ${data.maxBatchSize} 只。`);
    }
    if (typeof data.delayNotice === "string" && data.delayNotice) {
        lines.push(`说明: ${data.delayNotice}`);
    }
    lines.push(...formatMetaFooter(envelope.meta));
    return lines.join("\n");
}
