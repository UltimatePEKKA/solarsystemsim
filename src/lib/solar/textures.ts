import * as THREE from "three";
import type { BodyId } from "./bodies";

function hash2(x: number, y: number) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function noise(x: number, y: number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  return (
    (1 - uy) * ((1 - ux) * hash2(ix, iy) + ux * hash2(ix + 1, iy)) +
    uy * ((1 - ux) * hash2(ix, iy + 1) + ux * hash2(ix + 1, iy + 1))
  );
}

function fbm(x: number, y: number, octaves = 5) {
  let v = 0;
  let a = 0.5;
  let f = 1;
  for (let i = 0; i < octaves; i++) {
    v += a * noise(x * f, y * f);
    a *= 0.5;
    f *= 2.05;
  }
  return v;
}

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2d context unavailable");
  return { c, ctx };
}

function texFromCanvas(c: HTMLCanvasElement, colorSpace?: THREE.ColorSpace) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.ClampToEdgeWrapping;
  t.anisotropy = 4;
  t.colorSpace = colorSpace ?? THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

function mix(a: number[], b: number[], t: number) {
  return [
    a[0]! + (b[0]! - a[0]!) * t,
    a[1]! + (b[1]! - a[1]!) * t,
    a[2]! + (b[2]! - a[2]!) * t,
  ];
}

function put(data: Uint8ClampedArray, i: number, rgb: number[], a = 255) {
  data[i] = rgb[0]!;
  data[i + 1] = rgb[1]!;
  data[i + 2] = rgb[2]!;
  data[i + 3] = a;
}

function cratered(w: number, h: number, base: number[], dark: number[], light: number[]) {
  const { c, ctx } = canvas(w, h);
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const n = fbm(u * 8, v * 4, 6);
      const crater = Math.pow(Math.abs(noise(u * 18, v * 9) - 0.55), 0.35);
      let col = mix(dark, base, n);
      col = mix(col, light, crater * 0.35);
      put(d, (y * w + x) * 4, col);
    }
  }
  ctx.putImageData(img, 0, 0);
  return texFromCanvas(c);
}

function banded(
  w: number,
  h: number,
  bands: number[][],
  spot?: { y: number; x: number; r: number; color: number[] },
) {
  const { c, ctx } = canvas(w, h);
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const warp = (fbm(u * 6, v * 3, 4) - 0.5) * 0.08;
      const t = THREE.MathUtils.clamp(v + warp, 0, 0.999);
      const idx = t * (bands.length - 1);
      const i0 = Math.floor(idx);
      const col = mix(bands[i0]!, bands[Math.min(i0 + 1, bands.length - 1)]!, idx - i0);
      const grain = (fbm(u * 14, v * 10, 3) - 0.5) * 18;
      const rgb = col.map((c) => THREE.MathUtils.clamp(c + grain, 0, 255));
      if (spot) {
        const dx = (u - spot.x) * 2;
        const dy = (v - spot.y) * 4;
        const g = Math.exp(-(dx * dx + dy * dy) / (spot.r * spot.r));
        const mixed = mix(rgb, spot.color, g * 0.85);
        put(d, (y * w + x) * 4, mixed);
      } else {
        put(d, (y * w + x) * 4, rgb);
      }
    }
  }
  ctx.putImageData(img, 0, 0);
  return texFromCanvas(c);
}

function earthMap(w: number, h: number) {
  const { c, ctx } = canvas(w, h);
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const oceanDeep = [12, 42, 86];
  const ocean = [28, 84, 148];
  const land = [62, 112, 64];
  const desert = [168, 148, 92];
  const ice = [232, 236, 240];

  const blobs = [
    { lon: -90, lat: 40, rx: 0.22, ry: 0.28 },
    { lon: -60, lat: -12, rx: 0.12, ry: 0.28 },
    { lon: 20, lat: 10, rx: 0.16, ry: 0.32 },
    { lon: 80, lat: 45, rx: 0.34, ry: 0.22 },
    { lon: 100, lat: 20, rx: 0.22, ry: 0.18 },
    { lon: 135, lat: -25, rx: 0.12, ry: 0.1 },
    { lon: -42, lat: 72, rx: 0.12, ry: 0.08 },
  ];

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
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
      landW = THREE.MathUtils.clamp(landW + (n - 0.5) * 0.55, 0, 1);
      const polar = Math.max(0, Math.abs(lat) - 66) / 24;
      let col = mix(oceanDeep, ocean, n);
      if (landW > 0.42) {
        const arid = fbm(u * 4 + 9, v * 2, 3);
        col = mix(land, desert, THREE.MathUtils.smoothstep(0.45, 0.7, arid));
      }
      if (polar > 0) col = mix(col, ice, THREE.MathUtils.clamp(polar + n * 0.2, 0, 1));
      put(d, (y * w + x) * 4, col);
    }
  }
  ctx.putImageData(img, 0, 0);
  return texFromCanvas(c);
}

function cloudMap(w: number, h: number) {
  const { c, ctx } = canvas(w, h);
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const n = fbm(u * 7, v * 3.5, 5);
      const a = THREE.MathUtils.smoothstep(0.52, 0.78, n) * 180;
      put(d, (y * w + x) * 4, [235, 240, 245], a);
    }
  }
  ctx.putImageData(img, 0, 0);
  const t = texFromCanvas(c);
  t.premultiplyAlpha = false;
  return t;
}

function sunMap(w: number, h: number) {
  const { c, ctx } = canvas(w, h);
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const hot = [255, 244, 210];
  const mid = [255, 196, 96];
  const cool = [230, 120, 40];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const n = fbm((x / w) * 6, (y / h) * 3, 5);
      const col = mix(cool, mix(mid, hot, n), n);
      put(d, (y * w + x) * 4, col);
    }
  }
  ctx.putImageData(img, 0, 0);
  return texFromCanvas(c);
}

function glowSprite() {
  const { c, ctx } = canvas(256, 256);
  const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
  g.addColorStop(0, "rgba(255, 236, 190, 0.95)");
  g.addColorStop(0.25, "rgba(255, 186, 90, 0.35)");
  g.addColorStop(0.55, "rgba(255, 140, 40, 0.08)");
  g.addColorStop(1, "rgba(255, 120, 20, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const t = texFromCanvas(c);
  t.wrapS = THREE.ClampToEdgeWrapping;
  return t;
}

function saturnRings() {
  const w = 1024;
  const h = 8;
  const { c, ctx } = canvas(w, h);
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let x = 0; x < w; x++) {
    const t = x / (w - 1);
    let a = 0;
    let shade = 210;
    if (t < 0.12) a = 0;
    else if (t < 0.22) {
      a = 50;
      shade = 180;
    } else if (t < 0.48) {
      a = 170;
      shade = 220;
    } else if (t < 0.53) a = 12;
    else if (t < 0.82) {
      a = 130;
      shade = 200;
    } else if (t < 0.845) a = 18;
    else if (t < 0.96) {
      a = 70;
      shade = 190;
    } else a = 0;
    a *= 0.7 + noise(t * 40, 0.2) * 0.3;
    for (let y = 0; y < h; y++) {
      put(d, (y * w + x) * 4, [shade, shade - 12, shade - 28], a);
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = texFromCanvas(c);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function uranusRings() {
  const w = 512;
  const h = 4;
  const { c, ctx } = canvas(w, h);
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let x = 0; x < w; x++) {
    const t = x / (w - 1);
    const a = t > 0.2 && t < 0.9 ? 28 + (t > 0.48 && t < 0.52 ? 40 : 0) : 0;
    for (let y = 0; y < h; y++) put(d, (y * w + x) * 4, [200, 214, 220], a);
  }
  ctx.putImageData(img, 0, 0);
  return texFromCanvas(c);
}

export type TextureKit = {
  maps: Partial<Record<BodyId, THREE.Texture>>;
  clouds: THREE.Texture;
  sun: THREE.Texture;
  glow: THREE.Texture;
  saturnRings: THREE.Texture;
  uranusRings: THREE.Texture;
};

let kit: TextureKit | null = null;

export function getTextureKit(): TextureKit {
  if (kit) return kit;
  kit = {
    maps: {
      mercury: cratered(512, 256, [150, 144, 136], [90, 86, 80], [200, 196, 188]),
      venus: banded(512, 256, [
        [214, 186, 140],
        [232, 210, 164],
        [198, 168, 120],
        [236, 220, 180],
        [210, 180, 132],
      ]),
      earth: earthMap(768, 384),
      mars: cratered(512, 256, [176, 96, 58], [110, 48, 32], [210, 150, 110]),
      jupiter: banded(
        768,
        384,
        [
          [210, 176, 128],
          [186, 140, 92],
          [232, 208, 164],
          [168, 118, 78],
          [220, 188, 140],
          [196, 152, 104],
          [228, 200, 156],
        ],
        { x: 0.62, y: 0.62, r: 0.09, color: [176, 72, 48] },
      ),
      saturn: banded(768, 384, [
        [226, 206, 154],
        [210, 186, 128],
        [236, 220, 176],
        [198, 176, 120],
        [228, 210, 160],
      ]),
      uranus: banded(512, 256, [
        [154, 204, 210],
        [126, 186, 196],
        [176, 220, 224],
        [118, 176, 188],
      ]),
      neptune: banded(512, 256, [
        [48, 86, 168],
        [64, 112, 196],
        [36, 70, 150],
        [88, 140, 210],
        [40, 78, 160],
      ]),
      pluto: cratered(512, 256, [196, 168, 148], [140, 96, 88], [232, 214, 200]),
    },
    clouds: cloudMap(768, 384),
    sun: sunMap(512, 256),
    glow: glowSprite(),
    saturnRings: saturnRings(),
    uranusRings: uranusRings(),
  };
  return kit;
}
