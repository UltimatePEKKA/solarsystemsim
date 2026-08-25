import { i as __toESM } from "../_runtime.mjs";
import { _ as Vector3, v as require_jsx_runtime, y as require_react } from "../_libs/@react-three/drei+[...].mjs";
import { a as KM_PER_AU, c as Rotation_EQJ_ECL, i as HelioVector, n as HelioDistance, o as MakeTime, r as HelioState, s as RotateVector, t as Body } from "../_libs/astronomy-engine.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { a as Pause, c as Eye, i as Play, l as EyeOff, n as Sparkles, o as Orbit, r as RotateCcw, s as Focus } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Bu158HEf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function spinFromDay(dayHours) {
	const sign = dayHours < 0 ? -1 : 1;
	const relative = 24 / Math.abs(dayHours);
	return sign * Math.min(.72, Math.max(.06, .22 * relative));
}
var SOLAR_BODIES = [
	{
		id: "sun",
		name: "Sun",
		kind: "star",
		kindLabel: "G2V star",
		astro: null,
		color: "#ffd7a0",
		emissive: "#ffb347",
		radius: 1.72,
		focusDistance: 16,
		periodDays: 0,
		tilt: 7.25,
		dayHours: 609.12,
		spinRate: .08,
		diameterKm: 1392700,
		moons: 0,
		fact: "A G-type main-sequence star holding 99.8% of the system's mass. Light leaving its photosphere takes eight minutes to reach Earth.",
		stats: [
			{
				label: "Mass",
				value: "333,000 Earths"
			},
			{
				label: "Type",
				value: "G2V"
			},
			{
				label: "Surface",
				value: "5,772 K"
			},
			{
				label: "Age",
				value: "4.6 Gyr"
			}
		]
	},
	{
		id: "mercury",
		name: "Mercury",
		kind: "terrestrial",
		kindLabel: "Terrestrial",
		astro: Body.Mercury,
		color: "#b9b3ab",
		radius: .16,
		focusDistance: 3.4,
		periodDays: 87.969,
		tilt: .03,
		dayHours: 1407.6,
		spinRate: spinFromDay(1407.6),
		diameterKm: 4879,
		moons: 0,
		fact: "The innermost world. A day on Mercury lasts longer than its year, and surface temperatures swing by more than 600 °C.",
		stats: [
			{
				label: "Year",
				value: "88.0 days"
			},
			{
				label: "Day",
				value: "58.6 Earth days"
			},
			{
				label: "Moons",
				value: "None"
			},
			{
				label: "Gravity",
				value: "0.38 g"
			}
		]
	},
	{
		id: "venus",
		name: "Venus",
		kind: "terrestrial",
		kindLabel: "Terrestrial",
		astro: Body.Venus,
		color: "#e6d3b0",
		radius: .28,
		focusDistance: 4.6,
		periodDays: 224.701,
		tilt: 177.4,
		dayHours: -5832.5,
		spinRate: spinFromDay(-5832.5),
		diameterKm: 12104,
		moons: 0,
		fact: "Earth's dense twin, wrapped in sulfuric clouds. It spins backwards, and a solar day there lasts 117 Earth days.",
		stats: [
			{
				label: "Year",
				value: "224.7 days"
			},
			{
				label: "Day",
				value: "243 Earth days"
			},
			{
				label: "Moons",
				value: "None"
			},
			{
				label: "Atmosphere",
				value: "96% CO₂"
			}
		]
	},
	{
		id: "earth",
		name: "Earth",
		kind: "terrestrial",
		kindLabel: "Terrestrial",
		astro: Body.Earth,
		color: "#6ea0d0",
		radius: .3,
		focusDistance: 5.1,
		periodDays: 365.256,
		tilt: 23.44,
		dayHours: 23.934,
		spinRate: spinFromDay(23.934),
		diameterKm: 12742,
		moons: 1,
		clouds: true,
		fact: "The only world known to harbor life. Liquid water covers 71% of the surface, and a single large moon stabilizes its tilt.",
		stats: [
			{
				label: "Year",
				value: "365.26 days"
			},
			{
				label: "Day",
				value: "23.93 hours"
			},
			{
				label: "Moons",
				value: "1"
			},
			{
				label: "Tilt",
				value: "23.4°"
			}
		]
	},
	{
		id: "mars",
		name: "Mars",
		kind: "terrestrial",
		kindLabel: "Terrestrial",
		astro: Body.Mars,
		color: "#c4845a",
		radius: .2,
		focusDistance: 3.9,
		periodDays: 686.98,
		tilt: 25.19,
		dayHours: 24.623,
		spinRate: spinFromDay(24.623),
		diameterKm: 6779,
		moons: 2,
		fact: "A cold desert world with the tallest volcano and deepest canyon in the solar system. Polar ice caps wax and wane with its seasons.",
		stats: [
			{
				label: "Year",
				value: "687 days"
			},
			{
				label: "Day",
				value: "24.6 hours"
			},
			{
				label: "Moons",
				value: "2"
			},
			{
				label: "Tilt",
				value: "25.2°"
			}
		]
	},
	{
		id: "jupiter",
		name: "Jupiter",
		kind: "gas-giant",
		kindLabel: "Gas giant",
		astro: Body.Jupiter,
		color: "#d4b48a",
		radius: .98,
		focusDistance: 12.5,
		periodDays: 4332.589,
		tilt: 3.13,
		dayHours: 9.925,
		spinRate: spinFromDay(9.925),
		diameterKm: 139820,
		moons: 95,
		fact: "The system's largest planet, a failed star of hydrogen and helium. Its Great Red Spot is a storm older than recorded history.",
		stats: [
			{
				label: "Year",
				value: "11.86 years"
			},
			{
				label: "Day",
				value: "9.93 hours"
			},
			{
				label: "Moons",
				value: "95+"
			},
			{
				label: "Mass",
				value: "318 Earths"
			}
		]
	},
	{
		id: "saturn",
		name: "Saturn",
		kind: "gas-giant",
		kindLabel: "Gas giant",
		astro: Body.Saturn,
		color: "#e6d3a3",
		radius: .84,
		focusDistance: 14,
		periodDays: 10759.22,
		tilt: 26.73,
		dayHours: 10.656,
		spinRate: spinFromDay(10.656),
		diameterKm: 116460,
		moons: 146,
		hasRings: true,
		ringInner: 1.22,
		ringOuter: 2.32,
		ringColor: "#d9c7a0",
		fact: "A pale gas giant whose ice-and-rock rings span more than 250,000 km, yet in places are only tens of metres thick.",
		stats: [
			{
				label: "Year",
				value: "29.46 years"
			},
			{
				label: "Day",
				value: "10.7 hours"
			},
			{
				label: "Moons",
				value: "146+"
			},
			{
				label: "Tilt",
				value: "26.7°"
			}
		]
	},
	{
		id: "uranus",
		name: "Uranus",
		kind: "ice-giant",
		kindLabel: "Ice giant",
		astro: Body.Uranus,
		color: "#9fd2d8",
		radius: .5,
		focusDistance: 8.2,
		periodDays: 30685.4,
		tilt: 97.77,
		dayHours: -17.24,
		spinRate: spinFromDay(-17.24),
		diameterKm: 50724,
		moons: 28,
		hasRings: true,
		ringInner: 1.55,
		ringOuter: 2.05,
		ringColor: "#c5d4d8",
		fact: "An ice giant rolled onto its side. Its faint rings and moons orbit almost perpendicular to the ecliptic.",
		stats: [
			{
				label: "Year",
				value: "84.0 years"
			},
			{
				label: "Day",
				value: "17.2 hours"
			},
			{
				label: "Moons",
				value: "28"
			},
			{
				label: "Tilt",
				value: "97.8°"
			}
		]
	},
	{
		id: "neptune",
		name: "Neptune",
		kind: "ice-giant",
		kindLabel: "Ice giant",
		astro: Body.Neptune,
		color: "#4d7fd0",
		radius: .48,
		focusDistance: 8,
		periodDays: 60189,
		tilt: 28.32,
		dayHours: 16.11,
		spinRate: spinFromDay(16.11),
		diameterKm: 49244,
		moons: 16,
		fact: "The outermost giant, found by mathematics before it was seen. Winds in its deep blue atmosphere exceed 2,000 km/h.",
		stats: [
			{
				label: "Year",
				value: "164.8 years"
			},
			{
				label: "Day",
				value: "16.1 hours"
			},
			{
				label: "Moons",
				value: "16"
			},
			{
				label: "Wind",
				value: "2,000 km/h"
			}
		]
	},
	{
		id: "pluto",
		name: "Pluto",
		kind: "dwarf",
		kindLabel: "Dwarf planet",
		astro: Body.Pluto,
		color: "#c9b09a",
		radius: .12,
		focusDistance: 3.2,
		periodDays: 90560,
		tilt: 122.53,
		dayHours: -153.3,
		spinRate: spinFromDay(-153.3),
		diameterKm: 2377,
		moons: 5,
		fact: "A heart-marked world of nitrogen ice in the Kuiper belt. Its orbit is tilted 17° and crosses Neptune's, yet the two never collide.",
		stats: [
			{
				label: "Year",
				value: "248 years"
			},
			{
				label: "Day",
				value: "6.4 Earth days"
			},
			{
				label: "Moons",
				value: "5"
			},
			{
				label: "Orbit tilt",
				value: "17.1°"
			}
		]
	}
];
var PLANETS = SOLAR_BODIES.filter((b) => b.id !== "sun");
var SUN = SOLAR_BODIES[0];
function bodyById(id) {
	if (!id) return void 0;
	return SOLAR_BODIES.find((b) => b.id === id);
}
var EQJ_TO_ECL = Rotation_EQJ_ECL();
var KM_S_PER_AU_DAY = KM_PER_AU / 86400;
function eclipticOf(body, date) {
	const time = MakeTime(date);
	const ecl = RotateVector(EQJ_TO_ECL, HelioVector(body, time));
	const state = HelioState(body, time);
	const distanceAu = HelioDistance(body, time);
	const longitudeDeg = (Math.atan2(ecl.y, ecl.x) * 180 / Math.PI + 360) % 360;
	const latitudeDeg = Math.atan2(ecl.z, Math.hypot(ecl.x, ecl.y)) * 180 / Math.PI;
	const speedKmS = Math.hypot(state.vx, state.vy, state.vz) * KM_S_PER_AU_DAY;
	return {
		x: ecl.x,
		y: ecl.y,
		z: ecl.z,
		distanceAu,
		longitudeDeg,
		latitudeDeg,
		speedKmS
	};
}
function scenePosition(body, date, target) {
	const ecl = RotateVector(EQJ_TO_ECL, HelioVector(body, MakeTime(date)));
	return target.set(ecl.x * 11, ecl.z * 11, -ecl.y * 11);
}
function sampleOrbit(body, epoch, periodDays, samples = 192) {
	const t0 = MakeTime(epoch);
	const pts = [];
	for (let i = 0; i <= samples; i++) {
		const t = t0.AddDays(i / samples * periodDays);
		const ecl = RotateVector(EQJ_TO_ECL, HelioVector(body, t));
		pts.push(new Vector3(ecl.x * 11, ecl.z * 11, -ecl.y * 11));
	}
	return pts;
}
function formatAu(au) {
	if (au < .1) return `${au.toFixed(4)} AU`;
	if (au < 10) return `${au.toFixed(3)} AU`;
	return `${au.toFixed(2)} AU`;
}
function formatDeg(deg) {
	return `${deg < 0 ? "−" : "+"}${Math.abs(deg).toFixed(2)}°`;
}
function formatLon(deg) {
	return `${deg.toFixed(2)}°`;
}
var SPEED_MIN = .25;
var SPEED_MAX = 3650;
function speedToSlider(speed) {
	return Math.log(speed / SPEED_MIN) / Math.log(SPEED_MAX / SPEED_MIN);
}
function sliderToSpeed(t) {
	return SPEED_MIN * (SPEED_MAX / SPEED_MIN) ** t;
}
function formatSpeed(daysPerSec) {
	if (daysPerSec >= 365) return `${(daysPerSec / 365.25).toFixed(1)} y/s`;
	if (daysPerSec >= 30) return `${(daysPerSec / 30.437).toFixed(1)} mo/s`;
	if (daysPerSec >= 1) return `${daysPerSec.toFixed(1)} d/s`;
	return `${(daysPerSec * 24).toFixed(1)} h/s`;
}
function write(key, value) {
	try {
		localStorage.setItem(key, value);
	} catch {}
}
var useSimStore = create((set, get) => ({
	simTime: Date.now(),
	paused: false,
	speed: 18,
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
			const speed = speedRaw ? Number(speedRaw) : 18;
			set({
				hydrated: true,
				speed: Number.isFinite(speed) ? Math.min(SPEED_MAX, Math.max(SPEED_MIN, speed)) : 18,
				showLabels: localStorage.getItem("ephemeris.labels") !== "0",
				showOrbits: localStorage.getItem("ephemeris.orbits") !== "0",
				showAsteroids: localStorage.getItem("ephemeris.asteroids") !== "0"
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
	jumpDays: (days) => set({ simTime: get().simTime + days * 864e5 }),
	select: (id) => set((s) => ({
		selectedId: id,
		focusSerial: s.focusSerial + 1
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
		set({ simTime: simTime + dt * speed * 864e5 });
	}
}));
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var variants = {
	primary: "bg-accent text-accent-fg hover:bg-accent/90",
	ghost: "bg-transparent text-fg hover:bg-fg/8",
	outline: "bg-transparent text-fg shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]",
	quiet: "bg-bg-subtle/80 text-fg hover:bg-bg-subtle"
};
function Button({ className, variant = "ghost", size = "md", type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn("inline-flex items-center justify-center gap-2 font-medium", "transition-[background-color,box-shadow,transform,opacity] duration-[var(--motion-quick)] ease-[var(--ease-out)]", "active:not-disabled:scale-[0.96] disabled:opacity-40", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40", size === "md" && "h-11 rounded-md px-3.5 text-sm", size === "sm" && "h-9 rounded-sm px-3 text-xs tracking-wide", size === "icon" && "size-11 rounded-md", variants[variant], className),
		...props
	});
}
function formatUtc(ms) {
	const d = new Date(ms);
	return {
		date: new Intl.DateTimeFormat("en-GB", {
			timeZone: "UTC",
			day: "numeric",
			month: "short",
			year: "numeric"
		}).format(d),
		time: new Intl.DateTimeFormat("en-GB", {
			timeZone: "UTC",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hour12: false
		}).format(d)
	};
}
function isoDate(ms) {
	return new Date(ms).toISOString().slice(0, 10);
}
function Overlay() {
	const paused = useSimStore((s) => s.paused);
	const speed = useSimStore((s) => s.speed);
	const selectedId = useSimStore((s) => s.selectedId);
	const showLabels = useSimStore((s) => s.showLabels);
	const showOrbits = useSimStore((s) => s.showOrbits);
	const showAsteroids = useSimStore((s) => s.showAsteroids);
	const simTick = useSimStore((s) => Math.floor(s.simTime / 250));
	const simTime = useSimStore.getState().simTime;
	const dateInput = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		useSimStore.getState().hydrate();
	}, []);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			const tag = e.target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
			const store = useSimStore.getState();
			if (e.code === "Space") {
				e.preventDefault();
				store.togglePaused();
			} else if (e.key === "n" || e.key === "N") store.goNow();
			else if (e.key === "l" || e.key === "L") store.setShowLabels(!store.showLabels);
			else if (e.key === "o" || e.key === "O") store.setShowOrbits(!store.showOrbits);
			else if (e.key === "Escape") store.select(null);
			else if (e.key === "[") store.setSpeed(store.speed / 1.6);
			else if (e.key === "]") store.setSpeed(store.speed * 1.6);
			else if (e.key >= "0" && e.key <= "9") {
				const idx = Number(e.key);
				if (idx === 0) store.select("sun");
				else {
					const body = SOLAR_BODIES[idx];
					if (body) store.select(body.id);
				}
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	const { date, time } = formatUtc(simTime);
	const selected = bodyById(selectedId);
	const eph = (0, import_react.useMemo)(() => {
		if (!selected?.astro) return null;
		return eclipticOf(selected.astro, new Date(simTime));
	}, [simTick, selectedId]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute inset-0 z-10 text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "pointer-events-auto absolute top-0 right-0 left-0 flex flex-wrap items-start justify-between gap-3 p-4 pt-[max(1rem,env(safe-area-inset-top))] pr-[max(1rem,env(safe-area-inset-right))] pl-[max(1rem,env(safe-area-inset-left))] sm:p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hud-panel max-w-[min(100%,22rem)] rounded-xl p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-[1.65rem] leading-none tracking-[-0.03em] text-fg",
							children: "Ephemeris"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs tracking-[0.16em] text-fg-muted uppercase",
							children: "Live orrery"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "mt-3 block text-left",
							onClick: () => dateInput.current?.showPicker?.() ?? dateInput.current?.click(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-xl leading-tight tracking-[-0.02em] tabular-nums sm:text-2xl",
								children: date
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5 text-xs tracking-[0.12em] text-fg-muted uppercase tabular-nums",
								children: [time, " UTC"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: dateInput,
							type: "date",
							value: isoDate(simTime),
							min: "1800-01-01",
							max: "2500-12-31",
							"aria-label": "Jump to date",
							className: "sr-only",
							onChange: (e) => {
								const v = e.target.value;
								if (!v) return;
								useSimStore.getState().setSimTime(Date.parse(`${v}T12:00:00.000Z`));
							}
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hud-panel flex flex-col gap-3 rounded-xl p-3 sm:min-w-[17.5rem]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "quiet",
									size: "icon",
									className: "size-11 rounded-md",
									"aria-label": paused ? "Resume" : "Pause",
									onClick: () => useSimStore.getState().togglePaused(),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "relative size-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: cn("absolute inset-0 size-4 transition-[opacity,transform,filter] duration-[var(--motion-fast)] ease-[var(--ease-out)]", paused ? "scale-[0.25] opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-none") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: cn("absolute inset-0 size-4 transition-[opacity,transform,filter] duration-[var(--motion-fast)] ease-[var(--ease-out)]", paused ? "ml-px scale-100 opacity-100 blur-none" : "scale-[0.25] opacity-0 blur-[4px]") })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "quiet",
									size: "sm",
									className: "rounded-md",
									onClick: () => useSimStore.getState().goNow(),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-3.5" }), "Now"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "ml-auto text-xs tracking-wide text-fg-muted tabular-nums",
									children: formatSpeed(speed)
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "Simulation speed"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "speed-slider w-full",
								type: "range",
								min: 0,
								max: 1,
								step: .001,
								value: speedToSlider(speed),
								onChange: (e) => useSimStore.getState().setSpeed(sliderToSpeed(Number(e.target.value)))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: [
								{
									label: "1 d",
									value: 1
								},
								{
									label: "7 d",
									value: 7
								},
								{
									label: "30 d",
									value: 30
								},
								{
									label: "1 y",
									value: 365.25
								}
							].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								className: cn("h-8 rounded-sm px-2 text-[11px] tracking-wide text-fg-muted", Math.abs(speed - p.value) / p.value < .08 && "text-fg"),
								onClick: () => useSimStore.getState().setSpeed(p.value),
								children: p.label
							}, p.label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-1",
							children: [
								{
									label: "−10 y",
									days: -3652.5
								},
								{
									label: "−1 y",
									days: -365.25
								},
								{
									label: "+1 y",
									days: 365.25
								},
								{
									label: "+10 y",
									days: 3652.5
								}
							].map((j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-8 flex-1 rounded-sm px-1 text-[11px] tracking-wide text-fg-muted",
								onClick: () => useSimStore.getState().jumpDays(j.days),
								children: j.label
							}, j.label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
									pressed: showLabels,
									onPressed: () => useSimStore.getState().setShowLabels(!showLabels),
									label: "Labels",
									icon: showLabels ? Eye : EyeOff
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
									pressed: showOrbits,
									onPressed: () => useSimStore.getState().setShowOrbits(!showOrbits),
									label: "Orbits",
									icon: Orbit
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
									pressed: showAsteroids,
									onPressed: () => useSimStore.getState().setShowAsteroids(!showAsteroids),
									label: "Belt",
									icon: Sparkles
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "pointer-events-auto absolute top-[13.5rem] bottom-24 left-0 hidden w-[11.5rem] flex-col justify-center p-4 lg:flex",
				"aria-label": "Bodies",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hud-panel rounded-xl p-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => useSimStore.getState().select(null),
						className: cn("flex h-10 w-full items-center gap-2 rounded-md px-2.5 text-left text-xs tracking-[0.12em] uppercase transition-colors duration-[var(--motion-quick)]", selectedId === null ? "bg-fg/8 text-fg" : "text-fg-muted hover:text-fg"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Focus, { className: "size-3.5" }), "System"]
					}), SOLAR_BODIES.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BodyRow, {
						id: b.id,
						name: b.name,
						color: b.color,
						active: selectedId === b.id
					}, b.id))]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-auto absolute right-0 bottom-0 left-0 overflow-x-auto p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-max gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						label: "System",
						active: selectedId === null,
						onClick: () => useSimStore.getState().select(null)
					}), SOLAR_BODIES.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						label: b.name,
						color: b.color,
						active: selectedId === b.id,
						onClick: () => useSimStore.getState().select(b.id)
					}, b.id))]
				})
			}),
			selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "pointer-events-auto absolute right-4 bottom-24 hidden w-[19.5rem] lg:bottom-5 lg:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "hud-panel rounded-xl p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-[0.18em] text-fg-muted uppercase",
							children: selected.kindLabel
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display mt-1 text-3xl leading-none tracking-[-0.03em]",
							children: selected.name
						}),
						eph ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Distance",
									value: formatAu(eph.distanceAu)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Speed",
									value: `${eph.speedKmS.toFixed(2)} km/s`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Ecliptic λ",
									value: formatLon(eph.longitudeDeg)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Ecliptic β",
									value: formatDeg(eph.latitudeDeg)
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Distance",
								value: "—"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Center",
								value: "Barycenter ~0"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
							className: "mt-3 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-border pt-3 text-sm",
							children: selected.stats.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: s.label,
								value: s.value
							}, s.label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-pretty text-fg-muted",
							children: selected.fact
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-[11px] tracking-wide text-fg-subtle",
							children: "Sizes exaggerated. Distances and angles are true to scale."
						})
					]
				})
			}) : null,
			selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "pointer-events-auto absolute right-3 bottom-16 left-3 lg:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "hud-panel rounded-xl p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] tracking-[0.16em] text-fg-muted uppercase",
							children: selected.kindLabel
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl leading-none tracking-[-0.03em]",
							children: selected.name
						})] }), eph ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-fg-muted tabular-nums",
							children: formatAu(eph.distanceAu)
						}) : null]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 line-clamp-2 text-xs leading-relaxed text-fg-muted",
						children: selected.fact
					})]
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 text-[11px] tracking-[0.14em] text-fg-subtle uppercase lg:block",
				children: "Drag to orbit · Scroll to zoom · Click a world to focus"
			})
		]
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-[10px] tracking-[0.14em] text-fg-subtle uppercase",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-0.5 tabular-nums",
		children: value
	})] });
}
function BodyRow({ id, name, color, active }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => useSimStore.getState().select(id),
		className: cn("flex h-10 w-full items-center gap-2 rounded-md px-2.5 text-left text-xs tracking-[0.12em] uppercase transition-colors duration-[var(--motion-quick)]", active ? "bg-fg/8 text-fg" : "text-fg-muted hover:text-fg"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "size-1.5 shrink-0 rounded-full",
			style: { backgroundColor: color },
			"aria-hidden": true
		}), name]
	});
}
function Chip({ label, color, active, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: cn("flex h-11 items-center gap-2 rounded-md px-3 text-xs tracking-[0.12em] uppercase", "hud-panel transition-colors duration-[var(--motion-quick)]", active ? "text-fg" : "text-fg-muted"),
		children: [color ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "size-1.5 rounded-full",
			style: { backgroundColor: color },
			"aria-hidden": true
		}) : null, label]
	});
}
function Toggle({ pressed, onPressed, label, icon: Icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		"aria-pressed": pressed,
		onClick: onPressed,
		className: cn("flex h-9 flex-1 items-center justify-center gap-1.5 rounded-sm text-[11px] tracking-wide", "transition-colors duration-[var(--motion-quick)]", pressed ? "bg-fg/10 text-fg" : "text-fg-muted hover:text-fg"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5" }), label]
	});
}
var routes_exports = /* @__PURE__ */ __exportAll({ component: () => Home });
var SolarCanvas = (0, import_react.lazy)(() => import("./canvas-app-BSl8f40O.mjs").then((m) => ({ default: m.SolarCanvas })));
function Home() {
	const [mounted, setMounted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setMounted(true), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative h-dvh w-full overflow-hidden bg-bg text-fg",
		children: [mounted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoidFallback, {}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SolarCanvas, {})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoidFallback, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay, {})]
	});
}
function VoidFallback() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 bg-bg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(154,175,194,0.08),transparent_55%)]" })
	});
}
//#endregion
export { PLANETS as a, scenePosition as i, useSimStore as n, SUN as o, sampleOrbit as r, bodyById as s, routes_exports as t };
