import type { OrderFactory } from "./OrderFactory.js";
import type { VitaRegularis } from "./VitaRegularis.js";
import type { Clericus } from "./Clericus.js";
import type { OfficiumTitle } from "./OfficiumTitle.js";
import type { MonasticOffice } from "./MonasticOffice.js";

export class OrdoReligiosus {
  public members: VitaRegularis[] = [];

  constructor(
    public name: string,
    public factory: OrderFactory,
  ) {}

  professMember(candidate: Clericus): void {
    const membership = this.factory.createVitaRegularis(this);
    candidate.statusVitae = membership;
    this.members.push(membership);
    console.log(
      `[OrdoReligiosus] ${candidate.name} professed solemn vows of poverty, chastity, and obedience into ${this.name} under ${membership.rule}.`,
    );
  }

  foundHouse(houseName: string, headTitle: OfficiumTitle): MonasticOffice {
    const office = this.factory.createMonasticOffice(headTitle, houseName);
    const authority = this.factory.createAuthority();
    office.authority = authority;
    console.log(
      `[OrdoReligiosus] ${this.name} founded ${houseName} headed by ${headTitle} (Exempt from Bishop: ${authority.exemptFromBishop}).`,
    );
    return office;
  }
}
