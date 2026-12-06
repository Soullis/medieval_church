import { Clericus } from "./Clericus.js";
import { VitaSaecularis } from "./VitaSaecularis.js";
import { Tonsura } from "./Tonsura.js";
import { CistercianFactory } from "./CistercianFactory.js";
import { OrdoReligiosus } from "./OrdoReligiosus.js";
import { OfficiumTitle } from "./OfficiumTitle.js";
import { PapalAuthority } from "./PapalAuthority.js";
import { EpiscopalAuthority } from "./EpiscopalAuthority.js";
import { RoyalAuthority } from "./RoyalAuthority.js";
import { ArchidiaconalAuthority } from "./ArchidiaconalAuthority.js";
import { MonasticAuthority } from "./MonasticAuthority.js";
import { ParochialOffice } from "./ParochialOffice.js";
import { CapitularOffice } from "./CapitularOffice.js";
import { DiocesanOffice } from "./DiocesanOffice.js";

const papal = new PapalAuthority("Curia Romana");
const royal = new RoyalAuthority("Kingdom of England", papal);
const episcopal = new EpiscopalAuthority("Diocese of York", royal);
const archidiaconal = new ArchidiaconalAuthority(12, episcopal);

const cistercian = new OrdoReligiosus(
  "Ordo Cisterciensis",
  new CistercianFactory(),
);

const aelred = new Clericus(
  "Aelred",
  new VitaSaecularis("Royal Court at Westminster"),
  new Tonsura(),
);

cistercian.professMember(aelred);
for (let step = 0; step < 10; step += 1) {
  aelred.ordainNext();
}

const rievaulx = cistercian.foundHouse("Rievaulx", OfficiumTitle.ABBAS);
const monasticAuthority = rievaulx.authority as MonasticAuthority;
monasticAuthority.superior = papal;
aelred.officium = rievaulx;

aelred.liveDailyRule();
aelred.performOffice();

const parish = new ParochialOffice(
  OfficiumTitle.RECTOR,
  "St. Mary's Parish",
  40,
  200,
  episcopal,
);
parish.administer(aelred);

const cathedral = new CapitularOffice(
  OfficiumTitle.DECANUS,
  "York Minster",
  80,
  episcopal,
);
const ruralDeanery = new DiocesanOffice(
  OfficiumTitle.DECANUS_RURALIS,
  "East Riding",
  archidiaconal,
);
ruralDeanery.addSubordinate(parish);
ruralDeanery.addSubordinate(cathedral);
aelred.officium = ruralDeanery;
aelred.performOffice();

monasticAuthority.handleCase(aelred, "external canonical dispute");
episcopal.handleCase(aelred, "Advowson and feudal temporalities");
