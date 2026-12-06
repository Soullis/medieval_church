import { Authority } from "./Authority.js";
import type { Clericus } from "./Clericus.js";

export class ArchidiaconalAuthority extends Authority {
  constructor(
    public synodalFeePence: number,
    superior: Authority | null = null,
  ) {
    super("Archidiaconal Court", superior);
  }

  handleCase(actor: Clericus, caseType: string): void {
    const lowerCase = caseType.toLowerCase();
    const major =
      lowerCase.includes("matrimonial") ||
      lowerCase.includes("criminous") ||
      lowerCase.includes("property");
    if (major) {
      this.escalate(actor, caseType);
      return;
    }
    console.log(
      `[ArchidiaconalAuthority] ${actor.getIdentitySummary()} resolved minor case "${caseType}" locally; synodal fee: ${this.synodalFeePence} pence.`,
    );
  }
}
