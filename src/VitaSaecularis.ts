import type { StatusVitae } from "./StatusVitae.js";
import type { Clericus } from "./Clericus.js";

export class VitaSaecularis implements StatusVitae {
  constructor(public residence: string) {}

  observeRule(holder: Clericus): void {
    console.log(
        `[VitaSaecularis] ${holder.name} (${holder.sacramentalGrade.getGradeName()}) resided in the world at ${this.residence}, recited the daily Hours, and managed personal temporalities.`,
      );
  }

  getAffiliation(): string {
    return `Vita Saecularis (Residence: ${this.residence})`;
  }
}
