import type { Clericus } from "./Clericus.js";

export interface StatusVitae {
  observeRule(holder: Clericus): void;
  getAffiliation(): string;
}
