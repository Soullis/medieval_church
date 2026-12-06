import { Officium } from "./Officium.js";
import type { OfficiumTitle } from "./OfficiumTitle.js";
import type { Clericus } from "./Clericus.js";
import type { Authority } from "./Authority.js";

export class ParochialOffice extends Officium {
  constructor(
    title: OfficiumTitle,
    public parishName: string,
    public glebeAcres: number,
    public titheSheaves: number,
    authority: Authority | null = null,
  ) {
    super(title, authority);
  }

  performCuraAnimarum(holder: Clericus): boolean {
    return holder.sacramentalGrade.canCelebrateMass();
  }

  administer(holder: Clericus): void {
    if (this.performCuraAnimarum(holder)) {
      console.log(
        `[ParochialOffice] ${holder.getIdentitySummary()} acting as ${this.title} at ${this.parishName} celebrated Mass, administered sacraments, and collected ${this.titheSheaves} tithe sheaves from ${this.glebeAcres} glebe acres.`,
      );
    } else {
      console.log(
        `[ParochialOffice] ${holder.getIdentitySummary()} acting as ${this.title} at ${this.parishName} lacks Priest's orders for Mass; escalating to authority to endow a Vicarius Perpetuus.`,
      );
      this.authority?.handleCase(holder, "Ordination of Perpetual Vicar required");
    }
  }
}
