import type { OrdoReligiosus } from "./OrdoReligiosus.js";
import type { VitaRegularis } from "./VitaRegularis.js";
import type { MonasticOffice } from "./MonasticOffice.js";
import type { MonasticAuthority } from "./MonasticAuthority.js";
import type { OfficiumTitle } from "./OfficiumTitle.js";

export interface OrderFactory {
  createVitaRegularis(order: OrdoReligiosus): VitaRegularis;
  createMonasticOffice(title: OfficiumTitle, houseName: string): MonasticOffice;
  createAuthority(): MonasticAuthority;
}
