import { Officium } from "./Officium.js";
import type { OfficiumTitle } from "./OfficiumTitle.js";
import type { Clericus } from "./Clericus.js";
import type { Authority } from "./Authority.js";

export class MonasticOffice extends Officium {
  constructor(
    title: OfficiumTitle,
    public monasteryName: string,
    public estatesCount: number,
    authority: Authority | null = null,
  ) {
    super(title, authority);
  }

  manageObedientiaries(): string {
    return `supervised ${this.estatesCount} manors/granges, cloistral discipline, and daily Chapter`;
  }

  administer(holder: Clericus): void {
    console.log(
      `${this.formatActionLog(holder, `at ${this.monasteryName} ${this.manageObedientiaries()}`)}.`,
    );
  }
}
