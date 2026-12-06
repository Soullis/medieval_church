import type { SacramentalGrade } from "./SacramentalGrade.js";
import type { Clericus } from "./Clericus.js";
import { MinorOrderType } from "./MinorOrderType.js";
import { OrdoSacer } from "./OrdoSacer.js";
import { SacredOrderType } from "./SacredOrderType.js";

export class OrdoMinor implements SacramentalGrade {
  public celibacyRequired = false;

  constructor(public liturgicalFunction: MinorOrderType) {}

  canCelebrateMass(): boolean {
    return false;
  }

  getGradeName(): string {
    return `ORDO_MINOR (${this.liturgicalFunction})`;
  }

  ordain(holder: Clericus): void {
    switch (this.liturgicalFunction) {
      case MinorOrderType.OSTIARIUS:
        this.liturgicalFunction = MinorOrderType.LECTOR;
        console.log(
          `[Ordination] ${holder.name} advanced within Minor Orders from OSTIARIUS to LECTOR.`,
        );
        break;
      case MinorOrderType.LECTOR:
        this.liturgicalFunction = MinorOrderType.EXORCISTA;
        console.log(
          `[Ordination] ${holder.name} advanced within Minor Orders from LECTOR to EXORCISTA.`,
        );
        break;
      case MinorOrderType.EXORCISTA:
        this.liturgicalFunction = MinorOrderType.ACOLYTHUS;
        console.log(
          `[Ordination] ${holder.name} advanced within Minor Orders from EXORCISTA to ACOLYTHUS.`,
        );
        break;
      case MinorOrderType.ACOLYTHUS:
        holder.sacramentalGrade = new OrdoSacer(SacredOrderType.SUBDIACONUS);
        console.log(
          `[Ordination] ${holder.name} entered Sacred Orders as SUBDIACONUS; lifelong celibacy is now canonically binding.`,
        );
        break;
    }
  }
}
