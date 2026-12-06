import { Authority } from "./Authority.js";
import type { Clericus } from "./Clericus.js";

export class RoyalAuthority extends Authority {
  constructor(
    public crownRealm: string,
    superior: Authority | null = null,
  ) {
    super("Royal Authority", superior);
  }

  handleCase(actor: Clericus, caseType: string): void {
    console.log(
      `[RoyalAuthority] Crown of ${this.crownRealm} adjudicated "${caseType}" for ${actor.getIdentitySummary()} through writ or temporal court.`,
    );
  }
}
