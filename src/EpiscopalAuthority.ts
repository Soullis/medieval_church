import { Authority } from "./Authority.js";
import type { Clericus } from "./Clericus.js";

export class EpiscopalAuthority extends Authority {
  constructor(
    public dioceseName: string,
    superior: Authority | null = null,
  ) {
    super(`Episcopal Authority (${dioceseName})`, superior);
  }

  handleCase(actor: Clericus, caseType: string): void {
    const lowerCase = caseType.toLowerCase();
    if (
      lowerCase.includes("feudal") ||
      lowerCase.includes("advowson") ||
      lowerCase.includes("temporalit")
    ) {
      if (this.superior !== null) {
        console.log(
          `[EpiscopalAuthority] ${this.dioceseName} routed feudal temporalities or advowson case "${caseType}" to ${this.superior.jurisdictionName}.`,
        );
        this.superior.handleCase(actor, caseType);
      } else {
        console.log(
          `[EpiscopalAuthority] ${this.dioceseName} found no temporal court in the chain for case: ${caseType}.`,
        );
      }
      return;
    }
    if (lowerCase.includes("appeal") || lowerCase.includes("rome") || lowerCase.includes("canonical")) {
      this.escalate(actor, caseType);
      return;
    }
    console.log(
      `[EpiscopalAuthority] ${this.dioceseName} consistory court judged "${caseType}" for ${actor.getIdentitySummary()}.`,
    );
  }
}
