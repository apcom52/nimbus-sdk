export interface HttpClientOptions {
  baseUrl: string;
  apiKey: string;
  timeoutMs?: number;
}

export class HttpClient {
  private readonly baseUrl: string;
  private readonly apiKey: string;
  private readonly timeoutMs: number;

  constructor(options: HttpClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\/$/, "");
    this.apiKey = options.apiKey;
    this.timeoutMs = options.timeoutMs ?? 10_000;
  }

  async post<TResponse>(path: string, body?: unknown): Promise<TResponse> {
    return this.request<TResponse>("POST", path, body);
  }

  async get<TResponse>(path: string): Promise<TResponse> {
    return this.request<TResponse>("GET", path);
  }

  private async request<TResponse>(
    method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
    path: string,
    body?: unknown
  ): Promise<TResponse> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await fetch(`${this.baseUrl}${path}`, {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-api-key": this.apiKey,
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(
          `[Nimbus]: API request failed with status ${response.status}: ${text}`
        );
      }

      // 204 No Content
      if (response.status === 204) {
        return undefined as TResponse;
      }

      return (await response.json()) as TResponse;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        throw new Error("[Nimbus]: API request timeout");
      }

      throw error;
    } finally {
      clearTimeout(timeout);
    }
  }
}
