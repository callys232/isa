// Re-exports Nigerian-specific constants derived from the canonical locationData source.
// Do NOT define state lists here — locationData.ts is the single source of truth.

import { COUNTRIES } from "@/src/forms/locationData";

const NIGERIA = COUNTRIES.find(c => c.code === "NG");

export const NIGERIAN_STATES: string[] = NIGERIA?.states ?? [];

export const SOIL_TYPES: string[] = [
  "Sandy", "Clay", "Loamy", "Silty", "Peaty", "Chalky",
];

export const GROWING_SEASONS: string[] = [
  "Harmattan (Nov–Feb)",
  "Early Rains (Mar–May)",
  "Peak Rains (Jun–Aug)",
  "Late Rains (Sep–Oct)",
];

export const NORTHERN_STATES = new Set<string>([
  "Kano", "Katsina", "Sokoto", "Zamfara", "Jigawa", "Kebbi",
  "Kaduna", "Bauchi", "Borno", "Yobe", "Gombe", "Adamawa",
]);

export const SOUTHERN_STATES = new Set<string>([
  "Lagos", "Ogun", "Oyo", "Osun", "Ondo", "Edo", "Delta",
  "Rivers", "Bayelsa", "Cross River", "Imo", "Anambra",
  "Enugu", "Ebonyi", "Abia", "Akwa Ibom",
]);
