import type { OfficiumTitle } from "./OfficiumTitle.js";
import type { Authority } from "./Authority.js";
import type { Clericus } from "./Clericus.js";

export abstract class Officium {
  public authority: Authority | null;

  constructor(
    public title: OfficiumTitle,
    authority: Authority | null = null,
  ) {
    this.authority = authority;
  }

  abstract administer(holder: Clericus): void;

  formatActionLog(holder: Clericus, action: string): string {
    return `[${this.constructor.name}] ${holder.getIdentitySummary()} acting as ${this.title} ${action}`;
  }
}
