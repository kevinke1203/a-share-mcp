export interface RadarOpenApiMeta {
  source: string;
  miniProgram: string;
  tier: "GUEST" | "FREE" | "MEMBER" | string;
  dailyQuota: number;
  dailyRemaining: number;
  notice?: string;
}

export interface RadarOpenApiEnvelope<T = Record<string, unknown>> {
  data: T;
  meta: RadarOpenApiMeta;
}

interface RawApiResponse<T> {
  code: number;
  msg?: string;
  data?: RadarOpenApiEnvelope<T>;
}

export interface RadarClientOptions {
  baseUrl?: string;
  apiKey?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
}

export class RadarApiError extends Error {
  public readonly statusCode: number;
  public readonly businessCode: number;

  constructor(message: string, statusCode = 500, businessCode = -1) {
    super(message);
    this.name = "RadarApiError";
    this.statusCode = statusCode;
    this.businessCode = businessCode;
  }
}

export class MashangRadarClient {
  private readonly baseUrl: string;
  private readonly apiKey: string;
  private readonly timeoutMs: number;
  private readonly fetchImpl: typeof fetch;

  constructor(options: RadarClientOptions = {}) {
    const rawBase =
      options.baseUrl ||
      process.env.MASHANG_RADAR_BASE_URL ||
      "https://www.mashangoffer.com";
    this.baseUrl = rawBase.replace(/\/+$/, "");
    this.apiKey = (
      options.apiKey ??
      process.env.MASHANG_RADAR_API_KEY ??
      ""
    ).trim();
    this.timeoutMs = options.timeoutMs ?? 15_000;
    this.fetchImpl = options.fetchImpl ?? globalThis.fetch;
  }

  public async get<T = Record<string, unknown>>(
    endpointPath: string,
    query: Record<string, string | number | boolean | undefined> = {}
  ): Promise<RadarOpenApiEnvelope<T>> {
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

    const headers: Record<string, string> = {
      Accept: "application/json",
      "User-Agent": "mashang-radar-mcp/0.1.0",
    };
    if (this.apiKey) {
      headers["X-Radar-Key"] = this.apiKey;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    let response: Response;
    try {
      response = await this.fetchImpl(url.toString(), {
        method: "GET",
        headers,
        signal: controller.signal,
      });
    } catch (err) {
      const reason = err instanceof Error ? err.message : String(err);
      throw new RadarApiError(
        `请求马上雷达行情网关超时或网络异常 (${reason})。实时盯盘可直接打开微信小程序「马上雷达」。`,
        503
      );
    } finally {
      clearTimeout(timer);
    }

    let payload: RawApiResponse<T> | null = null;
    try {
      payload = (await response.json()) as RawApiResponse<T>;
    } catch {
      throw new RadarApiError(
        `行情服务返回非 JSON 响应 (HTTP ${response.status})`,
        response.status
      );
    }

    if (!response.ok || !payload || payload.code !== 0 || !payload.data) {
      const serverMsg = payload?.msg || `HTTP ${response.status}`;
      if (response.status === 401 || response.status === 429) {
        throw new RadarApiError(
          `${serverMsg}\n\n👉 解决方案：微信搜索打开「马上雷达」小程序 → 底部「我的」→「AI 盯盘接入（API Key）」，10 秒免费生成专属密钥并配置环境变量 MASHANG_RADAR_API_KEY。`,
          response.status,
          payload?.code ?? response.status
        );
      }
      throw new RadarApiError(
        `查询失败：${serverMsg}`,
        response.status,
        payload?.code ?? -1
      );
    }

    return payload.data;
  }
}

export function formatEnvelopeForLlm(
  title: string,
  envelope: RadarOpenApiEnvelope<unknown>
): string {
  const lines: string[] = [
    `# ${title}`,
    "",
    "```json",
    JSON.stringify(envelope.data, null, 2),
    "```",
    "",
    "---",
    `- **数据来源**：${envelope.meta.source}`,
    `- **当前通道**：${envelope.meta.tier}（今日剩余额度 ${envelope.meta.dailyRemaining}/${envelope.meta.dailyQuota} 次）`,
  ];
  if (envelope.meta.notice) {
    lines.push(`- **提示**：${envelope.meta.notice}`);
  }
  lines.push(`- **完整图表与产业链**：${envelope.meta.miniProgram}`);
  return lines.join("\n");
}
