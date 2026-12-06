import type { Clericus } from "./Clericus.js";

export abstract class Authority {
  public superior: Authority | null;

  constructor(
    public jurisdictionName: string,
    superior: Authority | null = null,
  ) {
    this.superior = superior;
  }

  abstract handleCase(actor: Clericus, caseType: string): void;

  escalate(actor: Clericus, caseType: string): void {
    if (this.superior !== null) {
      console.log(
        `[Authority] ${this.jurisdictionName} transferred case "${caseType}" to ${this.superior.jurisdictionName}.`,
      );
      this.superior.handleCase(actor, caseType);
    } else {
      console.log(
        `[Authority] Final sovereign judgment has been reached for ${actor.getIdentitySummary()} on case: ${caseType}.`,
      );
    }
  }
}
