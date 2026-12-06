import { Authority } from "./Authority.js";
import type { Clericus } from "./Clericus.js";

export class PapalAuthority extends Authority {
  constructor(public curiaLocation: string) {
    super("Papal Authority", null);
  }

  handleCase(actor: Clericus, caseType: string): void {
    console.log(
      `[PapalAuthority] Final canonical judgment issued at ${this.curiaLocation} for ${actor.getIdentitySummary()} on case: ${caseType}.`,
    );
  }
}
