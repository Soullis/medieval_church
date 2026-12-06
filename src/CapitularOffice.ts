import { Officium } from "./Officium.js";
import type { OfficiumTitle } from "./OfficiumTitle.js";
import type { Clericus } from "./Clericus.js";
import type { Authority } from "./Authority.js";

export class CapitularOffice extends Officium {
  constructor(
    title: OfficiumTitle,
    public cathedralName: string,
    public prebendMarks: number,
    authority: Authority | null = null,
  ) {
    super(title, authority);
  }

  governChoirAndSchool(): string {
    return `governed cathedral liturgy, chapter archive, and prebend worth ${this.prebendMarks} marks`;
  }

  administer(holder: Clericus): void {
    console.log(
      `${this.formatActionLog(holder, `at ${this.cathedralName} ${this.governChoirAndSchool()}`)}.`,
    );
  }
}
