import { HttpClient } from "../client/HttpClient.js";

export class ProjectController {
  private readonly entityBasePath = "/project";
  private readonly http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  /**
   * Add user to project
   * @param userKey - Unique user key. When you try to use existing user key, it will raise an error.
   * @returns void
   */
  async addUser(userKey: string): Promise<void> {
    return await this.http.post(`${this.entityBasePath}/user/create`, {
      userKey,
    });
  }
}
