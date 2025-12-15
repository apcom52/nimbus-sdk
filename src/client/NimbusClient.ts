import { HttpClient } from "./HttpClient.js";
import { ProjectController } from "../controller/ProjectController.js";

export interface NimbusClientOptions {
  apiKey: string;
  baseUrl?: string;
}

export class NimbusClient {
  private readonly http: HttpClient;
  /**
   * Methods for working with current project.
   */
  public readonly project: ProjectController;

  constructor(options: NimbusClientOptions) {
    if (!options.apiKey) {
      throw new Error("[Nimbus]: API key is required");
    }

    this.http = new HttpClient({
      apiKey: options.apiKey,
      baseUrl: options.baseUrl ?? "https://path-to-api.nimbus.app",
      timeoutMs: 10_000,
    });

    this.project = new ProjectController(this.http);
  }
}
