export declare const PACKAGE_VERSION: string;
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
export interface RadarClientOptions {
    baseUrl?: string;
    apiKey?: string;
    timeoutMs?: number;
    fetchImpl?: typeof fetch;
}
export declare class RadarApiError extends Error {
    readonly statusCode: number;
    readonly businessCode: number;
    readonly retryAfterSeconds?: number;
    constructor(message: string, statusCode?: number, businessCode?: number, retryAfterSeconds?: number);
}
export declare class MashangRadarClient {
    private readonly baseUrl;
    private readonly apiKey;
    private readonly timeoutMs;
    private readonly fetchImpl;
    constructor(options?: RadarClientOptions);
    get<T = Record<string, unknown>>(endpointPath: string, query?: Record<string, string | number | boolean | undefined>): Promise<RadarOpenApiEnvelope<T>>;
}
export declare function compactValue(value: unknown): unknown;
export declare function formatEnvelopeForLlm(title: string, envelope: RadarOpenApiEnvelope<unknown>, options?: {
    rawJson?: boolean;
}): string;
export declare function formatStockTableForLlm(title: string, envelope: RadarOpenApiEnvelope<Record<string, unknown>>, options?: {
    rawJson?: boolean;
}): string;
