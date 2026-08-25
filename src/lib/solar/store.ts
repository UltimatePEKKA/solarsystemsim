import { create } from "zustand";
import type { BodyId } from "./bodies";

export const SPEED_MIN = 0.25;
export const SPEED_MAX = 3650;

export function speedToSlider(speed: number): number {
  return Math.log(speed / SPEED_MIN) / Math.log(SPEED_MAX / SPEED_MIN);
}

export function sliderToSpeed(t: number): number {
  return SPEED_MIN * (SPEED_MAX / SPEED_MIN) ** t;
}

export function formatSpeed(daysPerSec: number): string {
  if (daysPerSec >= 365) return `${(daysPerSec / 365.25).toFixed(1)} y/s`;
  if (daysPerSec >= 30) return `${(daysPerSec / 30.437).toFixed(1)} mo/s`;
  if (daysPerSec >= 1) return `${daysPerSec.toFixed(1)} d/s`;
  return `${(daysPerSec * 24).toFixed(1)} h/s`;
}

type SimState = {
  simTime: number;
  paused: boolean;
  speed: number;
  selectedId: BodyId | null;
  showLabels: boolean;
  showOrbits: boolean;
  showAsteroids: boolean;
  focusSerial: number;
  hydrated: boolean;
  hydrate: () => void;
  setPaused: (paused: boolean) => void;
  togglePaused: () => void;
  setSpeed: (speed: number) => void;
  setSimTime: (ms: number) => void;
  jumpDays: (days: number) => void;
  select: (id: BodyId | null) => void;
  setShowLabels: (v: boolean) => void;
  setShowOrbits: (v: boolean) => void;
  setShowAsteroids: (v: boolean) => void;
  goNow: () => void;
  advance: (dt: number) => void;
};

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}

export const useSimStore = create<SimState>((set, get) => ({
  simTime: Date.now(),
  paused: false,
  speed: 8,
  selectedId: null,
  showLabels: true,
  showOrbits: true,
  showAsteroids: true,
  focusSerial: 0,
  hydrated: false,
  hydrate: () => {
    if (get().hydrated || typeof window === "undefined") return;
    try {
      const speedRaw = localStorage.getItem("ephemeris.speed");
      const speed = speedRaw ? Number(speedRaw) : 8;
      set({
        hydrated: true,
        speed: Number.isFinite(speed)
          ? Math.min(SPEED_MAX, Math.max(SPEED_MIN, speed))
          : 8,
        showLabels: localStorage.getItem("ephemeris.labels") !== "0",
        showOrbits: localStorage.getItem("ephemeris.orbits") !== "0",
        showAsteroids: localStorage.getItem("ephemeris.asteroids") !== "0",
      });
    } catch {
      set({ hydrated: true });
    }
  },
  setPaused: (paused) => set({ paused }),
  togglePaused: () => set({ paused: !get().paused }),
  setSpeed: (speed) => {
    const next = Math.min(SPEED_MAX, Math.max(SPEED_MIN, speed));
    set({ speed: next });
    write("ephemeris.speed", String(next));
  },
  setSimTime: (ms) => set({ simTime: ms }),
  jumpDays: (days) => set({ simTime: get().simTime + days * 86400000 }),
  select: (id) =>
    set((s) => ({
      selectedId: id,
      focusSerial: s.focusSerial + 1,
    })),
  setShowLabels: (v) => {
    set({ showLabels: v });
    write("ephemeris.labels", v ? "1" : "0");
  },
  setShowOrbits: (v) => {
    set({ showOrbits: v });
    write("ephemeris.orbits", v ? "1" : "0");
  },
  setShowAsteroids: (v) => {
    set({ showAsteroids: v });
    write("ephemeris.asteroids", v ? "1" : "0");
  },
  goNow: () => set({ simTime: Date.now() }),
  advance: (dt) => {
    const { paused, speed, simTime } = get();
    if (paused) return;
    set({ simTime: simTime + dt * speed * 86400000 });
  },
}));
