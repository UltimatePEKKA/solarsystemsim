import {
  Body,
  HelioDistance,
  HelioState,
  HelioVector,
  KM_PER_AU,
  MakeTime,
  RotateVector,
  Rotation_EQJ_ECL,
} from "astronomy-engine";
import * as THREE from "three";
import { AU_SCALE } from "./bodies";

const EQJ_TO_ECL = Rotation_EQJ_ECL();
const KM_S_PER_AU_DAY = KM_PER_AU / 86400;

export type EclipticState = {
  x: number;
  y: number;
  z: number;
  distanceAu: number;
  longitudeDeg: number;
  latitudeDeg: number;
  speedKmS: number;
};

export function eclipticOf(body: Body, date: Date): EclipticState {
  const time = MakeTime(date);
  const ecl = RotateVector(EQJ_TO_ECL, HelioVector(body, time));
  const state = HelioState(body, time);
  const distanceAu = HelioDistance(body, time);
  const longitudeDeg = ((Math.atan2(ecl.y, ecl.x) * 180) / Math.PI + 360) % 360;
  const latitudeDeg =
    (Math.atan2(ecl.z, Math.hypot(ecl.x, ecl.y)) * 180) / Math.PI;
  const speedKmS = Math.hypot(state.vx, state.vy, state.vz) * KM_S_PER_AU_DAY;
  return {
    x: ecl.x,
    y: ecl.y,
    z: ecl.z,
    distanceAu,
    longitudeDeg,
    latitudeDeg,
    speedKmS,
  };
}

export function scenePosition(body: Body, date: Date, target: THREE.Vector3) {
  const ecl = RotateVector(EQJ_TO_ECL, HelioVector(body, MakeTime(date)));
  return target.set(ecl.x * AU_SCALE, ecl.z * AU_SCALE, -ecl.y * AU_SCALE);
}

export function sampleOrbit(
  body: Body,
  epoch: Date,
  periodDays: number,
  samples = 192,
): THREE.Vector3[] {
  const t0 = MakeTime(epoch);
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = t0.AddDays((i / samples) * periodDays);
    const ecl = RotateVector(EQJ_TO_ECL, HelioVector(body, t));
    pts.push(
      new THREE.Vector3(ecl.x * AU_SCALE, ecl.z * AU_SCALE, -ecl.y * AU_SCALE),
    );
  }
  return pts;
}

export function formatAu(au: number): string {
  if (au < 0.1) return `${au.toFixed(4)} AU`;
  if (au < 10) return `${au.toFixed(3)} AU`;
  return `${au.toFixed(2)} AU`;
}

export function formatDeg(deg: number): string {
  const sign = deg < 0 ? "−" : "+";
  return `${sign}${Math.abs(deg).toFixed(2)}°`;
}

export function formatLon(deg: number): string {
  return `${deg.toFixed(2)}°`;
}
