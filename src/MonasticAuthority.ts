import { Authority } from "./Authority.js";
import type { Clericus } from "./Clericus.js";

export class MonasticAuthority extends Authority {
  constructor(
    jurisdictionName: string,
    public exemptFromBishop: boolean,
    superior: Authority | null = null,
  ) {
    super(jurisdictionName, superior);
  }

  handleCase(actor: Clericus, caseType: string): void {
    const lowerCase = caseType.toLowerCase();
    if (
      lowerCase.includes("claustral") ||
      lowerCase.includes("discipline") ||
      lowerCase.includes("internal")
    ) {
      console.log(
        `[MonasticAuthority] ${this.jurisdictionName} resolved internal claustral discipline for ${actor.getIdentitySummary()} on case: ${caseType}.`,
      );
      return;
    }
    if (this.exemptFromBishop) {
      console.log(
        `[MonasticAuthority] Exempt house invoked papal privilege, bypassing local bishop!`,
      );
      if (this.superior !== null) {
        this.superior.handleCase(actor, caseType);
      } else {
        this.escalate(actor, caseType);
      }
      return;
    }
    this.escalate(actor, caseType);
  }
}
