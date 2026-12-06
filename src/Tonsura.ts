import type { SacramentalGrade } from "./SacramentalGrade.js";
import type { Clericus } from "./Clericus.js";
import { OrdoMinor } from "./OrdoMinor.js";
import { MinorOrderType } from "./MinorOrderType.js";

export class Tonsura implements SacramentalGrade {
  public celibacyRequired = false;

  canCelebrateMass(): boolean {
    return false;
  }

  getGradeName(): string {
    return "TONSURA";
  }

  ordain(holder: Clericus): void {
    holder.sacramentalGrade = new OrdoMinor(MinorOrderType.OSTIARIUS);
    console.log(
      `[Ordination] ${holder.name} advanced from TONSURA to Minor Orders (OSTIARIUS).`,
    );
  }
}
