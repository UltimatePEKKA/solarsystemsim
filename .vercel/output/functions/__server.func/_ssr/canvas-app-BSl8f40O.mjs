import { i as __toESM } from "../_runtime.mjs";
import { _ as Vector3, c as useThree, d as CanvasTexture, f as ClampToEdgeWrapping, h as RepeatWrapping, i as Html, m as Object3D, n as OrbitControls, o as Canvas, p as MathUtils, r as Line, s as useFrame, t as Stars, v as require_jsx_runtime, y as require_react } from "../_libs/@react-three/drei+[...].mjs";
import { a as PLANETS, i as scenePosition, n as useSimStore, o as SUN, r as sampleOrbit, s as bodyById } from "./routes-Bu158HEf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/canvas-app-BSl8f40O.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function hash2(x, y) {
	const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
	return n - Math.floor(n);
}
function noise(x, y) {
	const ix = Math.floor(x);
	const iy = Math.floor(y);
	const fx = x - ix;
	const fy = y - iy;
	const ux = fx * fx * (3 - 2 * fx);
	const uy = fy * fy * (3 - 2 * fy);
	return (1 - uy) * ((1 - ux) * hash2(ix, iy) + ux * hash2(ix + 1, iy)) + uy * ((1 - ux) * hash2(ix, iy + 1) + ux * hash2(ix + 1, iy + 1));
}
function fbm(x, y, octaves = 5) {
	let v = 0;
	let a = .5;
	let f = 1;
	for (let i = 0; i < octaves; i++) {
		v += a * noise(x * f, y * f);
		a *= .5;
		f *= 2.05;
	}
	return v;
}
function canvas(w, h) {
	const c = document.createElement("canvas");
	c.width = w;
	c.height = h;
	const ctx = c.getContext("2d", { willReadFrequently: true });
	if (!ctx) throw new Error("2d context unavailable");
	return {
		c,
		ctx
	};
}
function texFromCanvas(c, colorSpace) {
	const t = new CanvasTexture(c);
	t.wrapS = RepeatWrapping;
	t.wrapT = ClampToEdgeWrapping;
	t.anisotropy = 4;
	t.colorSpace = colorSpace ?? "srgb";
	t.needsUpdate = true;
	return t;
}
function mix(a, b, t) {
	return [
		a[0] + (b[0] - a[0]) * t,
		a[1] + (b[1] - a[1]) * t,
		a[2] + (b[2] - a[2]) * t
	];
}
function put(data, i, rgb, a = 255) {
	data[i] = rgb[0];
	data[i + 1] = rgb[1];
	data[i + 2] = rgb[2];
	data[i + 3] = a;
}
function cratered(w, h, base, dark, light) {
	const { c, ctx } = canvas(w, h);
	const img = ctx.createImageData(w, h);
	const d = img.data;
	for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
		const u = x / w;
		const v = y / h;
		const n = fbm(u * 8, v * 4, 6);
		const crater = Math.pow(Math.abs(noise(u * 18, v * 9) - .55), .35);
		let col = mix(dark, base, n);
		col = mix(col, light, crater * .35);
		put(d, (y * w + x) * 4, col);
	}
	ctx.putImageData(img, 0, 0);
	return texFromCanvas(c);
}
function banded(w, h, bands, spot) {
	const { c, ctx } = canvas(w, h);
	const img = ctx.createImageData(w, h);
	const d = img.data;
	for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
		const u = x / w;
		const v = y / h;
		const warp = (fbm(u * 6, v * 3, 4) - .5) * .08;
		const idx = MathUtils.clamp(v + warp, 0, .999) * (bands.length - 1);
		const i0 = Math.floor(idx);
		const col = mix(bands[i0], bands[Math.min(i0 + 1, bands.length - 1)], idx - i0);
		const grain = (fbm(u * 14, v * 10, 3) - .5) * 18;
		const rgb = col.map((c) => MathUtils.clamp(c + grain, 0, 255));
		if (spot) {
			const dx = (u - spot.x) * 2;
			const dy = (v - spot.y) * 4;
			const g = Math.exp(-(dx * dx + dy * dy) / (spot.r * spot.r));
			const mixed = mix(rgb, spot.color, g * .85);
			put(d, (y * w + x) * 4, mixed);
		} else put(d, (y * w + x) * 4, rgb);
	}
	ctx.putImageData(img, 0, 0);
	return texFromCanvas(c);
}
function earthMap(w, h) {
	const { c, ctx } = canvas(w, h);
	const img = ctx.createImageData(w, h);
	const d = img.data;
	const oceanDeep = [
		12,
		42,
		86
	];
	const ocean = [
		28,
		84,
		148
	];
	const land = [
		62,
		112,
		64
	];
	const desert = [
		168,
		148,
		92
	];
	const ice = [
		232,
		236,
		240
	];
	const blobs = [
		{
			lon: -90,
			lat: 40,
			rx: .22,
			ry: .28
		},
		{
			lon: -60,
			lat: -12,
			rx: .12,
			ry: .28
		},
		{
			lon: 20,
			lat: 10,
			rx: .16,
			ry: .32
		},
		{
			lon: 80,
			lat: 45,
			rx: .34,
			ry: .22
		},
		{
			lon: 100,
			lat: 20,
			rx: .22,
			ry: .18
		},
		{
			lon: 135,
			lat: -25,
			rx: .12,
			ry: .1
		},
		{
			lon: -42,
			lat: 72,
			rx: .12,
			ry: .08
		}
	];
	for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
		const u = x / w;
		const v = y / h;
		const lon = u * 360 - 180;
		const lat = 90 - v * 180;
		const n = fbm(u * 6, v * 3, 5);
		let landW = 0;
		for (const b of blobs) {
			let dlon = Math.abs(lon - b.lon);
			if (dlon > 180) dlon = 360 - dlon;
			const dx = dlon / 180 / b.rx;
			const dy = (lat - b.lat) / 90 / b.ry;
			landW = Math.max(landW, Math.exp(-(dx * dx + dy * dy) * 2.2));
		}
		landW = MathUtils.clamp(landW + (n - .5) * .55, 0, 1);
		const polar = Math.max(0, Math.abs(lat) - 66) / 24;
		let col = mix(oceanDeep, ocean, n);
		if (landW > .42) {
			const arid = fbm(u * 4 + 9, v * 2, 3);
			col = mix(land, desert, MathUtils.smoothstep(.45, .7, arid));
		}
		if (polar > 0) col = mix(col, ice, MathUtils.clamp(polar + n * .2, 0, 1));
		put(d, (y * w + x) * 4, col);
	}
	ctx.putImageData(img, 0, 0);
	return texFromCanvas(c);
}
function cloudMap(w, h) {
	const { c, ctx } = canvas(w, h);
	const img = ctx.createImageData(w, h);
	const d = img.data;
	for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
		const u = x / w;
		const v = y / h;
		const n = fbm(u * 7, v * 3.5, 5);
		const a = MathUtils.smoothstep(.52, .78, n) * 180;
		put(d, (y * w + x) * 4, [
			235,
			240,
			245
		], a);
	}
	ctx.putImageData(img, 0, 0);
	const t = texFromCanvas(c);
	t.premultiplyAlpha = false;
	return t;
}
function sunMap(w, h) {
	const { c, ctx } = canvas(w, h);
	const img = ctx.createImageData(w, h);
	const d = img.data;
	const hot = [
		255,
		244,
		210
	];
	const mid = [
		255,
		196,
		96
	];
	const cool = [
		230,
		120,
		40
	];
	for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
		const n = fbm(x / w * 6, y / h * 3, 5);
		const col = mix(cool, mix(mid, hot, n), n);
		put(d, (y * w + x) * 4, col);
	}
	ctx.putImageData(img, 0, 0);
	return texFromCanvas(c);
}
function glowSprite() {
	const { c, ctx } = canvas(256, 256);
	const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
	g.addColorStop(0, "rgba(255, 236, 190, 0.95)");
	g.addColorStop(.25, "rgba(255, 186, 90, 0.35)");
	g.addColorStop(.55, "rgba(255, 140, 40, 0.08)");
	g.addColorStop(1, "rgba(255, 120, 20, 0)");
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, 256, 256);
	const t = texFromCanvas(c);
	t.wrapS = ClampToEdgeWrapping;
	return t;
}
function saturnRings() {
	const w = 1024;
	const h = 8;
	const { c, ctx } = canvas(w, h);
	const img = ctx.createImageData(w, h);
	const d = img.data;
	for (let x = 0; x < w; x++) {
		const t = x / 1023;
		let a = 0;
		let shade = 210;
		if (t < .12) a = 0;
		else if (t < .22) {
			a = 50;
			shade = 180;
		} else if (t < .48) {
			a = 170;
			shade = 220;
		} else if (t < .53) a = 12;
		else if (t < .82) {
			a = 130;
			shade = 200;
		} else if (t < .845) a = 18;
		else if (t < .96) {
			a = 70;
			shade = 190;
		} else a = 0;
		a *= .7 + noise(t * 40, .2) * .3;
		for (let y = 0; y < h; y++) put(d, (y * w + x) * 4, [
			shade,
			shade - 12,
			shade - 28
		], a);
	}
	ctx.putImageData(img, 0, 0);
	const tex = texFromCanvas(c);
	tex.wrapS = ClampToEdgeWrapping;
	tex.wrapT = ClampToEdgeWrapping;
	return tex;
}
function uranusRings() {
	const w = 512;
	const h = 4;
	const { c, ctx } = canvas(w, h);
	const img = ctx.createImageData(w, h);
	const d = img.data;
	for (let x = 0; x < w; x++) {
		const t = x / 511;
		const a = t > .2 && t < .9 ? 28 + (t > .48 && t < .52 ? 40 : 0) : 0;
		for (let y = 0; y < h; y++) put(d, (y * w + x) * 4, [
			200,
			214,
			220
		], a);
	}
	ctx.putImageData(img, 0, 0);
	return texFromCanvas(c);
}
var kit = null;
function getTextureKit() {
	if (kit) return kit;
	kit = {
		maps: {
			mercury: cratered(512, 256, [
				150,
				144,
				136
			], [
				90,
				86,
				80
			], [
				200,
				196,
				188
			]),
			venus: banded(512, 256, [
				[
					214,
					186,
					140
				],
				[
					232,
					210,
					164
				],
				[
					198,
					168,
					120
				],
				[
					236,
					220,
					180
				],
				[
					210,
					180,
					132
				]
			]),
			earth: earthMap(768, 384),
			mars: cratered(512, 256, [
				176,
				96,
				58
			], [
				110,
				48,
				32
			], [
				210,
				150,
				110
			]),
			jupiter: banded(768, 384, [
				[
					210,
					176,
					128
				],
				[
					186,
					140,
					92
				],
				[
					232,
					208,
					164
				],
				[
					168,
					118,
					78
				],
				[
					220,
					188,
					140
				],
				[
					196,
					152,
					104
				],
				[
					228,
					200,
					156
				]
			], {
				x: .62,
				y: .62,
				r: .09,
				color: [
					176,
					72,
					48
				]
			}),
			saturn: banded(768, 384, [
				[
					226,
					206,
					154
				],
				[
					210,
					186,
					128
				],
				[
					236,
					220,
					176
				],
				[
					198,
					176,
					120
				],
				[
					228,
					210,
					160
				]
			]),
			uranus: banded(512, 256, [
				[
					154,
					204,
					210
				],
				[
					126,
					186,
					196
				],
				[
					176,
					220,
					224
				],
				[
					118,
					176,
					188
				]
			]),
			neptune: banded(512, 256, [
				[
					48,
					86,
					168
				],
				[
					64,
					112,
					196
				],
				[
					36,
					70,
					150
				],
				[
					88,
					140,
					210
				],
				[
					40,
					78,
					160
				]
			]),
			pluto: cratered(512, 256, [
				196,
				168,
				148
			], [
				140,
				96,
				88
			], [
				232,
				214,
				200
			])
		},
		clouds: cloudMap(768, 384),
		sun: sunMap(512, 256),
		glow: glowSprite(),
		saturnRings: saturnRings(),
		uranusRings: uranusRings()
	};
	return kit;
}
var _pos = new Vector3();
var _offset = new Vector3();
var _desired = new Vector3();
var _radial = new Vector3();
var _up = new Vector3(0, 1, 0);
var _before = new Vector3();
var _dummy = new Object3D();
var _date = /* @__PURE__ */ new Date();
function simDate() {
	_date.setTime(useSimStore.getState().simTime);
	return _date;
}
function prefersReducedMotion() {
	if (typeof window === "undefined") return false;
	return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Scene() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("color", {
			attach: "background",
			args: ["#050508"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("fog", {
			attach: "fog",
			args: [
				"#050508",
				280,
				1400
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", {
			intensity: .045,
			color: "#c8d0dc"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hemisphereLight", { args: [
			"#1c2230",
			"#050508",
			.22
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stars, {
			radius: 420,
			depth: 90,
			count: 7e3,
			factor: 3.2,
			saturation: .08,
			fade: true,
			speed: .25
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {}),
		PLANETS.map((body) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Planet, { body }, body.id)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrbitTrails, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AsteroidBelt, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraRig, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimClock, {})
	] });
}
function SimClock() {
	useFrame((_, dt) => {
		useSimStore.getState().advance(Math.min(dt, .1));
	});
	return null;
}
function Sun() {
	const group = (0, import_react.useRef)(null);
	const kit = getTextureKit();
	const selected = useSimStore((s) => s.selectedId === "sun");
	useFrame((_, dt) => {
		const { paused } = useSimStore.getState();
		if (!paused && group.current) group.current.rotation.y += SUN.spinRate * Math.min(dt, .1);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		onClick: (e) => {
			e.stopPropagation();
			useSimStore.getState().select("sun");
		},
		onPointerOver: () => {
			document.body.style.cursor = "pointer";
		},
		onPointerOut: () => {
			document.body.style.cursor = "";
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
				color: "#fff1d0",
				intensity: 4.2,
				distance: 0,
				decay: 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
				ref: group,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					SUN.radius,
					64,
					48
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					map: kit.sun,
					toneMapped: false
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				scale: 1.12,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					SUN.radius,
					32,
					24
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					color: "#ffb056",
					transparent: true,
					opacity: .18,
					depthWrite: false,
					toneMapped: false
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sprite", {
				scale: [
					SUN.radius * 9.5,
					SUN.radius * 9.5,
					1
				],
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("spriteMaterial", {
					map: kit.glow,
					transparent: true,
					depthWrite: false,
					blending: 2,
					opacity: .55,
					toneMapped: false
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BodyLabel, {
				body: SUN,
				active: selected
			})
		]
	});
}
function Planet({ body }) {
	const root = (0, import_react.useRef)(null);
	const spin = (0, import_react.useRef)(null);
	const clouds = (0, import_react.useRef)(null);
	const kit = getTextureKit();
	const selected = useSimStore((s) => s.selectedId === body.id);
	const map = kit.maps[body.id];
	const tilt = body.tilt * Math.PI / 180;
	useFrame((_, dt) => {
		const { paused } = useSimStore.getState();
		if (!root.current || !body.astro) return;
		scenePosition(body.astro, simDate(), _pos);
		root.current.position.copy(_pos);
		if (!paused) {
			const step = body.spinRate * Math.min(dt, .1);
			if (spin.current) spin.current.rotation.y += step;
			if (clouds.current) clouds.current.rotation.y += step * 1.15;
		}
	});
	const ringMap = body.id === "saturn" ? kit.saturnRings : kit.uranusRings;
	const ringOpacity = body.id === "saturn" ? .92 : .45;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		ref: root,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
			rotation: [
				0,
				0,
				tilt
			],
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
				ref: spin,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
						onClick: (e) => {
							e.stopPropagation();
							useSimStore.getState().select(body.id);
						},
						onPointerOver: () => {
							document.body.style.cursor = "pointer";
						},
						onPointerOut: () => {
							document.body.style.cursor = "";
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
							body.radius,
							48,
							36
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
							map,
							color: map ? "#ffffff" : body.color,
							roughness: body.kind === "gas-giant" || body.kind === "ice-giant" ? .55 : .78,
							metalness: .04,
							emissive: selected ? body.color : "#000000",
							emissiveIntensity: selected ? .08 : 0
						})]
					}),
					body.clouds ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
						ref: clouds,
						scale: 1.02,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
							body.radius,
							48,
							36
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
							map: kit.clouds,
							transparent: true,
							opacity: .42,
							depthWrite: false,
							roughness: 1,
							metalness: 0
						})]
					}) : null,
					body.hasRings ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
						rotation: [
							Math.PI / 2,
							0,
							0
						],
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ringGeometry", { args: [
							body.radius * (body.ringInner ?? 1.3),
							body.radius * (body.ringOuter ?? 2.1),
							96
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
							map: ringMap,
							color: body.ringColor ?? "#ddd",
							transparent: true,
							opacity: ringOpacity,
							side: 2,
							depthWrite: false,
							roughness: .6,
							metalness: .15
						})]
					}) : null
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BodyLabel, {
			body,
			active: selected
		})]
	});
}
function BodyLabel({ body, active }) {
	if (!useSimStore((s) => s.showLabels)) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Html, {
		position: [
			0,
			body.radius + .38,
			0
		],
		center: true,
		sprite: true,
		pointerEvents: "none",
		zIndexRange: [20, 0],
		wrapperClass: `planet-label${active ? " is-active" : ""}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: body.name })
	});
}
function OrbitTrails() {
	const show = useSimStore((s) => s.showOrbits);
	const selectedId = useSimStore((s) => s.selectedId);
	const simBucket = useSimStore((s) => Math.floor(s.simTime / 10368e6));
	const paths = (0, import_react.useMemo)(() => {
		const epoch = new Date(useSimStore.getState().simTime);
		return PLANETS.map((body) => ({
			id: body.id,
			color: body.color,
			points: body.astro ? sampleOrbit(body.astro, epoch, body.periodDays, 160) : []
		}));
	}, [simBucket]);
	if (!show) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", { children: paths.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
		points: p.points,
		color: p.color,
		lineWidth: selectedId === p.id ? 1.6 : 1,
		transparent: true,
		opacity: selectedId === p.id ? .7 : .28,
		depthWrite: false
	}, p.id)) });
}
function AsteroidBelt() {
	const mesh = (0, import_react.useRef)(null);
	const show = useSimStore((s) => s.showAsteroids);
	const count = 720;
	(0, import_react.useEffect)(() => {
		const inst = mesh.current;
		if (!inst) return;
		const rand = mulberry32(20260825);
		for (let i = 0; i < count; i++) {
			const a = (2.15 + rand() * 1.2) * 11;
			const theta = rand() * Math.PI * 2;
			const inc = (rand() - .5) * .14;
			_dummy.position.set(Math.cos(theta) * a, Math.sin(inc) * a * .35, Math.sin(theta) * a);
			_dummy.rotation.set(rand() * 6, rand() * 6, rand() * 6);
			const s = .018 + rand() * .04;
			_dummy.scale.set(s, s * (.6 + rand() * .6), s);
			_dummy.updateMatrix();
			inst.setMatrixAt(i, _dummy.matrix);
		}
		inst.instanceMatrix.needsUpdate = true;
		inst.computeBoundingSphere();
	}, [count]);
	useFrame((_, dt) => {
		const { paused, speed } = useSimStore.getState();
		if (paused || !mesh.current) return;
		mesh.current.rotation.y += Math.min(dt, .1) * .004 * Math.min(speed, 80);
	});
	if (!show) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("instancedMesh", {
		ref: mesh,
		args: [
			void 0,
			void 0,
			count
		],
		frustumCulled: false,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("icosahedronGeometry", { args: [1, 0] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			color: "#8a8176",
			roughness: .92,
			metalness: .08
		})]
	});
}
function mulberry32(seed) {
	let a = seed >>> 0;
	return () => {
		a += 1831565813;
		let t = a;
		t = Math.imul(t ^ t >>> 15, t | 1);
		t ^= t + Math.imul(t ^ t >>> 7, t | 61);
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function CameraRig() {
	const controls = (0, import_react.useRef)(null);
	const arriving = (0, import_react.useRef)(true);
	const selectedId = useSimStore((s) => s.selectedId);
	const focusSerial = useSimStore((s) => s.focusSerial);
	const camera = useThree((s) => s.camera);
	const reduce = (0, import_react.useRef)(prefersReducedMotion());
	(0, import_react.useEffect)(() => {
		arriving.current = true;
	}, [selectedId, focusSerial]);
	useFrame((_, dt) => {
		const c = controls.current;
		if (!c) return;
		const d = Math.min(dt, .1);
		const k = reduce.current ? 1 : 1 - Math.exp(-3.4 * d);
		const { selectedId: id } = useSimStore.getState();
		const body = bodyById(id);
		const target = c.target;
		if (body?.astro) scenePosition(body.astro, simDate(), _pos);
		else _pos.set(0, 0, 0);
		const goalDist = body ? body.focusDistance : 64;
		if (arriving.current) {
			if (body?.id === "sun" || !body) _radial.set(.42, .38, 1).normalize();
			else {
				_radial.copy(_pos);
				if (_radial.lengthSq() < 1e-4) _radial.set(.42, .38, 1);
				_radial.normalize();
			}
			_desired.copy(_pos).addScaledVector(_radial, goalDist * .62).addScaledVector(_up, goalDist * .48);
			camera.position.lerp(_desired, k);
			target.lerp(_pos, k);
			if (camera.position.distanceTo(_desired) < .35) arriving.current = false;
		} else {
			_before.copy(target);
			target.lerp(_pos, k);
			_offset.copy(target).sub(_before);
			camera.position.add(_offset);
		}
		c.update();
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrbitControls, {
		ref: controls,
		makeDefault: true,
		enableDamping: true,
		dampingFactor: .08,
		minDistance: 2.2,
		maxDistance: 780,
		maxPolarAngle: Math.PI * .95,
		minPolarAngle: .05,
		enablePan: true
	});
}
function SolarCanvas() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 bg-bg touch-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Canvas, {
			camera: {
				position: [
					0,
					22,
					42
				],
				fov: 42,
				near: .08,
				far: 2500
			},
			dpr: [1, 1.75],
			gl: {
				antialias: true,
				alpha: false,
				powerPreference: "high-performance"
			},
			onCreated: ({ gl }) => {
				gl.setClearColor("#050508");
				gl.toneMapping = 4;
				gl.toneMappingExposure = 1.08;
			},
			onPointerMissed: () => {},
			style: { touchAction: "none" },
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scene, {})
			})
		})
	});
}
//#endregion
export { SolarCanvas };
