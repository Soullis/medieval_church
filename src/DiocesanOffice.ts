import { Officium } from "./Officium.js";
import type { OfficiumTitle } from "./OfficiumTitle.js";
import type { Clericus } from "./Clericus.js";
import type { Authority } from "./Authority.js";

export class DiocesanOffice extends Officium {
  public subordinates: Officium[] = [];

  constructor(
    title: OfficiumTitle,
    public territoryName: string,
    authority: Authority | null = null,
  ) {
    super(title, authority);
  }

  addSubordinate(office: Officium): void {
    this.subordinates.push(office);
  }

  conductVisitation(): string {
    return `conducted canonical visitation across ${this.subordinates.length} subordinate offices in ${this.territoryName}`;
  }

  administer(holder: Clericus): void {
    console.log(
      `${this.formatActionLog(holder, this.conductVisitation())}.`,
    );
    for (const subordinate of this.subordinates) {
      subordinate.administer(holder);
    }
  }
}
