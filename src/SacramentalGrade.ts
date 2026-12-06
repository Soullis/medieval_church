import type { Clericus } from "./Clericus.js";

export interface SacramentalGrade {
  celibacyRequired: boolean;
  canCelebrateMass(): boolean;
  getGradeName(): string;
  ordain(holder: Clericus): void;
}
