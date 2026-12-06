import { RegulaType } from "./RegulaType.js";
import { VitaRegularis } from "./VitaRegularis.js";
import { MonasticOffice } from "./MonasticOffice.js";
import { MonasticAuthority } from "./MonasticAuthority.js";
import type { OrderFactory } from "./OrderFactory.js";
import type { OrdoReligiosus } from "./OrdoReligiosus.js";
import type { OfficiumTitle } from "./OfficiumTitle.js";

export class CistercianFactory implements OrderFactory {
  createVitaRegularis(order: OrdoReligiosus): VitaRegularis {
    return new VitaRegularis(RegulaType.CARTA_CARITATIS, order);
  }

  createMonasticOffice(title: OfficiumTitle, houseName: string): MonasticOffice {
    return new MonasticOffice(title, houseName, 12);
  }

  createAuthority(): MonasticAuthority {
    return new MonasticAuthority("Cistercian General Chapter", true);
  }
}
