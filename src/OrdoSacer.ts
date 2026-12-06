import type { SacramentalGrade } from "./SacramentalGrade.js";
import type { Clericus } from "./Clericus.js";
import { SacredOrderType } from "./SacredOrderType.js";

export class OrdoSacer implements SacramentalGrade {
  public celibacyRequired = true;

  constructor(public sacredGrade: SacredOrderType) {}

  canCelebrateMass(): boolean {
    return this.sacredGrade === SacredOrderType.PRESBYTER;
  }

  getGradeName(): string {
    return this.sacredGrade;
  }

  ordain(holder: Clericus): void {
    if (this.sacredGrade === SacredOrderType.SUBDIACONUS) {
      this.sacredGrade = SacredOrderType.DIACONUS;
      console.log(
        `[Ordination] ${holder.name} promoted from SUBDIACONUS to DIACONUS.`,
      );
    } else if (this.sacredGrade === SacredOrderType.DIACONUS) {
      this.sacredGrade = SacredOrderType.PRESBYTER;
      console.log(
        `[Ordination] ${holder.name} ordained PRESBYTER and granted power to celebrate Mass.`,
      );
    } else {
      console.log(
        `[Ordination] ${holder.name} is already at the highest sacramental order (PRESBYTER); episcopal office requires election and consecration, not a higher order.`,
      );
    }
  }
}
