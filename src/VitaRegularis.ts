import type { StatusVitae } from "./StatusVitae.js";
import type { Clericus } from "./Clericus.js";
import type { RegulaType } from "./RegulaType.js";
import type { OrdoReligiosus } from "./OrdoReligiosus.js";

export class VitaRegularis implements StatusVitae {
  constructor(
    public rule: RegulaType,
    public order: OrdoReligiosus,
  ) {}

  observeRule(holder: Clericus): void {
    console.log(
      `[VitaRegularis] ${holder.name} (${holder.sacramentalGrade.getGradeName()}) of ${this.order.name} observed cloistered stability, silence, and choral Opus Dei under ${this.rule}.`,
    );
  }

  getAffiliation(): string {
    return `${this.order.name} (${this.rule})`;
  }
}
