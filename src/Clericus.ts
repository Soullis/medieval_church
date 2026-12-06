import type { StatusVitae } from "./StatusVitae.js";
import type { SacramentalGrade } from "./SacramentalGrade.js";
import type { Officium } from "./Officium.js";

export class Clericus {
  constructor(
    public name: string,
    public statusVitae: StatusVitae,
    public sacramentalGrade: SacramentalGrade,
    public officium: Officium | null = null,
  ) {}

  liveDailyRule(): void {
    this.statusVitae.observeRule(this);
  }

  ordainNext(): void {
    this.sacramentalGrade.ordain(this);
  }

  performOffice(): void {
    if (this.officium !== null) {
      this.officium.administer(this);
    } else {
      console.log(
        `${this.name} currently holds no institutional benefice or monastic obedience.`,
      );
    }
  }

  getIdentitySummary(): string {
    return `${this.name} [${this.statusVitae.getAffiliation()}, ${this.sacramentalGrade.getGradeName()}]`;
  }
}
