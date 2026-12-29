export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "HEAD" | "OPTIONS";
export interface HttpOptions {
    /** Default "GET". */
    method?: HttpMethod;
    headers?: Record<string, string>;
    /** Added to the URL, encoded. */
    query?: Record<string, string | number | boolean>;
    /** Raw body, without NUL bytes: FiveM sends the body only up to the first one (encode binary data, base64 for instance). */
    body?: string;
    /** Body encoded to JSON, with `Content-Type: application/json` unless a header sets it. */
    json?: unknown;
    /** Default true. */
    followRedirects?: boolean;
    /** Rejects after it; the request itself is not canceled. */
    timeoutMs?: number;
}
/** A response, whatever its status: check `ok` or `status`. */
declare class HttpResponse {
    readonly status: number;
    /** Undefined when FiveM gives no body (it gives none for most error statuses, see `error`). */
    readonly body: string | undefined;
    readonly headers: Record<string, string>;
    /** Status from 200 to 299. */
    readonly ok: boolean;
    /** FiveM's error text when the status is not a success. */
    readonly error: string | undefined;
    constructor(status: number, 
    /** Undefined when FiveM gives no body (it gives none for most error statuses, see `error`). */
    body: string | undefined, headers: Record<string, string>, error: string | undefined);
    /** The body decoded from JSON, or an error message when there is no body or it is not JSON. */
    json(): [value: unknown, error: string | undefined];
    toString(): string;
}
export { HttpResponse };
export declare class Http {
    private constructor();
    /**
     * Sends an HTTP request. Resolves with the response, whatever its status; rejects only when no response came
     * (network error, invalid URL, `timeoutMs`) or an option is invalid.
     * ```ts
     * const res = await Http.requestAsync("https://api.example.com/items", {
     *   method: "POST",
     *   json: { name: "box" },
     *   headers: { Authorization: `Bearer ${token}` },
     * });
     * if (res.ok) console.log(res.json()[0]);
     * ```
     */
    static requestAsync(url: string, options?: HttpOptions): Promise<HttpResponse>;
    /** `requestAsync` with the GET method. */
    static getAsync(url: string, options?: HttpOptions): Promise<HttpResponse>;
    /** `requestAsync` with the POST method. An object body is sent as JSON, a string as is. */
    static postAsync(url: string, body?: object | string, options?: HttpOptions): Promise<HttpResponse>;
}
