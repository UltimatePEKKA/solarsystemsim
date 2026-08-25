import { Body } from "astronomy-engine";

export const AU_SCALE = 11;

export type BodyId =
  | "sun"
  | "mercury"
  | "venus"
  | "earth"
  | "mars"
  | "jupiter"
  | "saturn"
  | "uranus"
  | "neptune"
  | "pluto";

export type BodyKind = "star" | "terrestrial" | "gas-giant" | "ice-giant" | "dwarf";

export type SolarBody = {
  id: BodyId;
  name: string;
  kind: BodyKind;
  kindLabel: string;
  astro: Body | null;
  color: string;
  emissive?: string;
  /** Visual radius in scene units (not to scale). */
  radius: number;
  /** Camera distance when focused. */
  focusDistance: number;
  /** Sidereal orbital period in days, for trail sampling. */
  periodDays: number;
  /** Axial tilt in degrees. */
  tilt: number;
  /** Sidereal rotation in hours; negative = retrograde. */
  dayHours: number;
  /** Pleasant visual spin rate (rad/s), signed. */
  spinRate: number;
  diameterKm: number;
  moons: number;
  fact: string;
  stats: { label: string; value: string }[];
  hasRings?: boolean;
  ringInner?: number;
  ringOuter?: number;
  ringColor?: string;
  clouds?: boolean;
};

function spinFromDay(dayHours: number): number {
  const sign = dayHours < 0 ? -1 : 1;
  const abs = Math.abs(dayHours);
  const relative = 24 / abs;
  const mag = Math.min(0.72, Math.max(0.06, 0.22 * relative));
  return sign * mag;
}

export const SOLAR_BODIES: SolarBody[] = [
  {
    id: "sun",
    name: "Sun",
    kind: "star",
    kindLabel: "G2V star",
    astro: null,
    color: "#ffd7a0",
    emissive: "#ffb347",
    radius: 1.38,
    focusDistance: 16,
    periodDays: 0,
    tilt: 7.25,
    dayHours: 609.12,
    spinRate: 0.08,
    diameterKm: 1_392_700,
    moons: 0,
    fact: "A G-type main-sequence star holding 99.8% of the system's mass. Light leaving its photosphere takes eight minutes to reach Earth.",
    stats: [
      { label: "Mass", value: "333,000 Earths" },
      { label: "Type", value: "G2V" },
      { label: "Surface", value: "5,772 K" },
      { label: "Age", value: "4.6 Gyr" },
    ],
  },
  {
    id: "mercury",
    name: "Mercury",
    kind: "terrestrial",
    kindLabel: "Terrestrial",
    astro: Body.Mercury,
    color: "#b9b3ab",
    radius: 0.16,
    focusDistance: 3.4,
    periodDays: 87.969,
    tilt: 0.03,
    dayHours: 1407.6,
    spinRate: spinFromDay(1407.6),
    diameterKm: 4_879,
    moons: 0,
    fact: "The innermost world. A day on Mercury lasts longer than its year, and surface temperatures swing by more than 600 °C.",
    stats: [
      { label: "Year", value: "88.0 days" },
      { label: "Day", value: "58.6 Earth days" },
      { label: "Moons", value: "None" },
      { label: "Gravity", value: "0.38 g" },
    ],
  },
  {
    id: "venus",
    name: "Venus",
    kind: "terrestrial",
    kindLabel: "Terrestrial",
    astro: Body.Venus,
    color: "#e6d3b0",
    radius: 0.28,
    focusDistance: 4.6,
    periodDays: 224.701,
    tilt: 177.4,
    dayHours: -5832.5,
    spinRate: spinFromDay(-5832.5),
    diameterKm: 12_104,
    moons: 0,
    fact: "Earth's dense twin, wrapped in sulfuric clouds. It spins backwards, and a solar day there lasts 117 Earth days.",
    stats: [
      { label: "Year", value: "224.7 days" },
      { label: "Day", value: "243 Earth days" },
      { label: "Moons", value: "None" },
      { label: "Atmosphere", value: "96% CO₂" },
    ],
  },
  {
    id: "earth",
    name: "Earth",
    kind: "terrestrial",
    kindLabel: "Terrestrial",
    astro: Body.Earth,
    color: "#6ea0d0",
    radius: 0.3,
    focusDistance: 5.1,
    periodDays: 365.256,
    tilt: 23.44,
    dayHours: 23.934,
    spinRate: spinFromDay(23.934),
    diameterKm: 12_742,
    moons: 1,
    clouds: true,
    fact: "The only world known to harbor life. Liquid water covers 71% of the surface, and a single large moon stabilizes its tilt.",
    stats: [
      { label: "Year", value: "365.26 days" },
      { label: "Day", value: "23.93 hours" },
      { label: "Moons", value: "1" },
      { label: "Tilt", value: "23.4°" },
    ],
  },
  {
    id: "mars",
    name: "Mars",
    kind: "terrestrial",
    kindLabel: "Terrestrial",
    astro: Body.Mars,
    color: "#c4845a",
    radius: 0.2,
    focusDistance: 3.9,
    periodDays: 686.98,
    tilt: 25.19,
    dayHours: 24.623,
    spinRate: spinFromDay(24.623),
    diameterKm: 6_779,
    moons: 2,
    fact: "A cold desert world with the tallest volcano and deepest canyon in the solar system. Polar ice caps wax and wane with its seasons.",
    stats: [
      { label: "Year", value: "687 days" },
      { label: "Day", value: "24.6 hours" },
      { label: "Moons", value: "2" },
      { label: "Tilt", value: "25.2°" },
    ],
  },
  {
    id: "jupiter",
    name: "Jupiter",
    kind: "gas-giant",
    kindLabel: "Gas giant",
    astro: Body.Jupiter,
    color: "#d4b48a",
    radius: 0.98,
    focusDistance: 12.5,
    periodDays: 4332.589,
    tilt: 3.13,
    dayHours: 9.925,
    spinRate: spinFromDay(9.925),
    diameterKm: 139_820,
    moons: 95,
    fact: "The system's largest planet, a failed star of hydrogen and helium. Its Great Red Spot is a storm older than recorded history.",
    stats: [
      { label: "Year", value: "11.86 years" },
      { label: "Day", value: "9.93 hours" },
      { label: "Moons", value: "95+" },
      { label: "Mass", value: "318 Earths" },
    ],
  },
  {
    id: "saturn",
    name: "Saturn",
    kind: "gas-giant",
    kindLabel: "Gas giant",
    astro: Body.Saturn,
    color: "#e6d3a3",
    radius: 0.84,
    focusDistance: 14,
    periodDays: 10759.22,
    tilt: 26.73,
    dayHours: 10.656,
    spinRate: spinFromDay(10.656),
    diameterKm: 116_460,
    moons: 146,
    hasRings: true,
    ringInner: 1.22,
    ringOuter: 2.32,
    ringColor: "#d9c7a0",
    fact: "A pale gas giant whose ice-and-rock rings span more than 250,000 km, yet in places are only tens of metres thick.",
    stats: [
      { label: "Year", value: "29.46 years" },
      { label: "Day", value: "10.7 hours" },
      { label: "Moons", value: "146+" },
      { label: "Tilt", value: "26.7°" },
    ],
  },
  {
    id: "uranus",
    name: "Uranus",
    kind: "ice-giant",
    kindLabel: "Ice giant",
    astro: Body.Uranus,
    color: "#9fd2d8",
    radius: 0.5,
    focusDistance: 8.2,
    periodDays: 30685.4,
    tilt: 97.77,
    dayHours: -17.24,
    spinRate: spinFromDay(-17.24),
    diameterKm: 50_724,
    moons: 28,
    hasRings: true,
    ringInner: 1.55,
    ringOuter: 2.05,
    ringColor: "#c5d4d8",
    fact: "An ice giant rolled onto its side. Its faint rings and moons orbit almost perpendicular to the ecliptic.",
    stats: [
      { label: "Year", value: "84.0 years" },
      { label: "Day", value: "17.2 hours" },
      { label: "Moons", value: "28" },
      { label: "Tilt", value: "97.8°" },
    ],
  },
  {
    id: "neptune",
    name: "Neptune",
    kind: "ice-giant",
    kindLabel: "Ice giant",
    astro: Body.Neptune,
    color: "#4d7fd0",
    radius: 0.48,
    focusDistance: 8,
    periodDays: 60189,
    tilt: 28.32,
    dayHours: 16.11,
    spinRate: spinFromDay(16.11),
    diameterKm: 49_244,
    moons: 16,
    fact: "The outermost giant, found by mathematics before it was seen. Winds in its deep blue atmosphere exceed 2,000 km/h.",
    stats: [
      { label: "Year", value: "164.8 years" },
      { label: "Day", value: "16.1 hours" },
      { label: "Moons", value: "16" },
      { label: "Wind", value: "2,000 km/h" },
    ],
  },
  {
    id: "pluto",
    name: "Pluto",
    kind: "dwarf",
    kindLabel: "Dwarf planet",
    astro: Body.Pluto,
    color: "#c9b09a",
    radius: 0.12,
    focusDistance: 3.2,
    periodDays: 90560,
    tilt: 122.53,
    dayHours: -153.3,
    spinRate: spinFromDay(-153.3),
    diameterKm: 2_377,
    moons: 5,
    fact: "A heart-marked world of nitrogen ice in the Kuiper belt. Its orbit is tilted 17° and crosses Neptune's, yet the two never collide.",
    stats: [
      { label: "Year", value: "248 years" },
      { label: "Day", value: "6.4 Earth days" },
      { label: "Moons", value: "5" },
      { label: "Orbit tilt", value: "17.1°" },
    ],
  },
];

export const PLANETS = SOLAR_BODIES.filter((b) => b.id !== "sun");
export const SUN = SOLAR_BODIES[0]!;

export function bodyById(id: BodyId | null): SolarBody | undefined {
  if (!id) return undefined;
  return SOLAR_BODIES.find((b) => b.id === id);
}

export const SYSTEM_FOCUS_DISTANCE = 56;
