import { Html, Line, OrbitControls, Stars } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import {
  AU_SCALE,
  PLANETS,
  SUN,
  SYSTEM_FOCUS_DISTANCE,
  bodyById,
  type SolarBody,
} from "@/lib/solar/bodies";
import { sampleOrbit, scenePosition } from "@/lib/solar/ephemeris";
import { useSimStore } from "@/lib/solar/store";
import { getTextureKit } from "@/lib/solar/textures";

const _pos = new THREE.Vector3();
const _offset = new THREE.Vector3();
const _desired = new THREE.Vector3();
const _radial = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _before = new THREE.Vector3();
const _dummy = new THREE.Object3D();
const _date = new Date();

function simDate() {
  _date.setTime(useSimStore.getState().simTime);
  return _date;
}

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Scene() {
  return (
    <>
      <color attach="background" args={["#050508"]} />
      <fog attach="fog" args={["#050508", 280, 1400]} />
      <ambientLight intensity={0.045} color="#c8d0dc" />
      <hemisphereLight args={["#1c2230", "#050508", 0.22]} />
      <Stars
        radius={420}
        depth={90}
        count={7000}
        factor={3.2}
        saturation={0.08}
        fade
        speed={0.25}
      />
      <Sun />
      {PLANETS.map((body) => (
        <Planet key={body.id} body={body} />
      ))}
      <OrbitTrails />
      <AsteroidBelt />
      <CameraRig />
      <SimClock />
    </>
  );
}

function SimClock() {
  useFrame((_, dt) => {
    useSimStore.getState().advance(Math.min(dt, 0.1));
  });
  return null;
}

function Sun() {
  const group = useRef<THREE.Group>(null);
  const kit = getTextureKit();
  const selected = useSimStore((s) => s.selectedId === "sun");

  useFrame((_, dt) => {
    const { paused } = useSimStore.getState();
    if (!paused && group.current) {
      group.current.rotation.y += SUN.spinRate * Math.min(dt, 0.1);
    }
  });

  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        useSimStore.getState().select("sun");
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      <pointLight color="#fff1d0" intensity={4.2} distance={0} decay={0} />
      <group ref={group}>
        <mesh>
          <sphereGeometry args={[SUN.radius, 64, 48]} />
          <meshBasicMaterial map={kit.sun} toneMapped={false} />
        </mesh>
      </group>
      <mesh scale={1.12}>
        <sphereGeometry args={[SUN.radius, 32, 24]} />
        <meshBasicMaterial
          color="#ffb056"
          transparent
          opacity={0.18}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <sprite scale={[SUN.radius * 5.4, SUN.radius * 5.4, 1]}>
        <spriteMaterial
          map={kit.glow}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.55}
          toneMapped={false}
        />
      </sprite>
      <BodyLabel body={SUN} active={selected} />
    </group>
  );
}

function Planet({ body }: { body: SolarBody }) {
  const root = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const clouds = useRef<THREE.Mesh>(null);
  const kit = getTextureKit();
  const selected = useSimStore((s) => s.selectedId === body.id);
  const map = kit.maps[body.id];
  const tilt = (body.tilt * Math.PI) / 180;

  useFrame((_, dt) => {
    const { paused } = useSimStore.getState();
    if (!root.current || !body.astro) return;
    scenePosition(body.astro, simDate(), _pos);
    root.current.position.copy(_pos);
    if (!paused) {
      const step = body.spinRate * Math.min(dt, 0.1);
      if (spin.current) spin.current.rotation.y += step;
      if (clouds.current) clouds.current.rotation.y += step * 1.15;
    }
  });

  const ringMap = body.id === "saturn" ? kit.saturnRings : kit.uranusRings;
  const ringOpacity = body.id === "saturn" ? 0.92 : 0.45;

  return (
    <group ref={root}>
      <group rotation={[0, 0, tilt]}>
        <group ref={spin}>
          <mesh
            onClick={(e) => {
              e.stopPropagation();
              useSimStore.getState().select(body.id);
            }}
            onPointerOver={() => {
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "";
            }}
          >
            <sphereGeometry args={[body.radius, 48, 36]} />
            <meshStandardMaterial
              map={map}
              color={map ? "#ffffff" : body.color}
              roughness={
                body.kind === "gas-giant" || body.kind === "ice-giant" ? 0.55 : 0.78
              }
              metalness={0.04}
              emissive={selected ? body.color : "#000000"}
              emissiveIntensity={selected ? 0.08 : 0}
            />
          </mesh>
          {body.clouds ? (
            <mesh ref={clouds} scale={1.02}>
              <sphereGeometry args={[body.radius, 48, 36]} />
              <meshStandardMaterial
                map={kit.clouds}
                transparent
                opacity={0.42}
                depthWrite={false}
                roughness={1}
                metalness={0}
              />
            </mesh>
          ) : null}
          {body.hasRings ? (
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry
                args={[
                  body.radius * (body.ringInner ?? 1.3),
                  body.radius * (body.ringOuter ?? 2.1),
                  96,
                ]}
              />
              <meshStandardMaterial
                map={ringMap}
                color={body.ringColor ?? "#ddd"}
                transparent
                opacity={ringOpacity}
                side={THREE.DoubleSide}
                depthWrite={false}
                roughness={0.6}
                metalness={0.15}
              />
            </mesh>
          ) : null}
        </group>
      </group>
      <BodyLabel body={body} active={selected} />
    </group>
  );
}

function BodyLabel({ body, active }: { body: SolarBody; active: boolean }) {
  const show = useSimStore((s) => s.showLabels);
  const [near, setNear] = useState(true);
  const inner = body.id === "sun" || body.kind === "terrestrial";

  useFrame(({ camera }) => {
    if (!show) return;
    const dist = camera.position.length();
    const next = active || !inner || dist < 22;
    setNear((prev) => (prev === next ? prev : next));
  });

  if (!show || !near) return null;
  return (
    <Html
      position={[0, body.radius + 0.38, 0]}
      center
      sprite
      pointerEvents="none"
      zIndexRange={[4, 0]}
      wrapperClass={`planet-label${active ? " is-active" : ""}`}
    >
      <span>{body.name}</span>
    </Html>
  );
}

function OrbitTrails() {
  const show = useSimStore((s) => s.showOrbits);
  const selectedId = useSimStore((s) => s.selectedId);
  const simBucket = useSimStore((s) => Math.floor(s.simTime / (120 * 86400000)));

  const paths = useMemo(() => {
    const epoch = new Date(useSimStore.getState().simTime);
    return PLANETS.map((body) => ({
      id: body.id,
      color: body.color,
      points: body.astro
        ? sampleOrbit(body.astro, epoch, body.periodDays, 160)
        : [],
    }));
  }, [simBucket]);

  if (!show) return null;

  return (
    <group>
      {paths.map((p) => (
        <Line
          key={p.id}
          points={p.points}
          color={p.color}
          lineWidth={selectedId === p.id ? 1.6 : 1}
          transparent
          opacity={selectedId === p.id ? 0.7 : 0.28}
          depthWrite={false}
        />
      ))}
    </group>
  );
}

function AsteroidBelt() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const show = useSimStore((s) => s.showAsteroids);
  const count = 720;

  useEffect(() => {
    const inst = mesh.current;
    if (!inst) return;
    const rand = mulberry32(20260825);
    for (let i = 0; i < count; i++) {
      const a = (2.15 + rand() * 1.2) * AU_SCALE;
      const theta = rand() * Math.PI * 2;
      const inc = (rand() - 0.5) * 0.14;
      _dummy.position.set(
        Math.cos(theta) * a,
        Math.sin(inc) * a * 0.35,
        Math.sin(theta) * a,
      );
      _dummy.rotation.set(rand() * 6, rand() * 6, rand() * 6);
      const s = 0.018 + rand() * 0.04;
      _dummy.scale.set(s, s * (0.6 + rand() * 0.6), s);
      _dummy.updateMatrix();
      inst.setMatrixAt(i, _dummy.matrix);
    }
    inst.instanceMatrix.needsUpdate = true;
    inst.computeBoundingSphere();
  }, [count]);

  useFrame((_, dt) => {
    const { paused, speed } = useSimStore.getState();
    if (paused || !mesh.current) return;
    mesh.current.rotation.y += Math.min(dt, 0.1) * 0.004 * Math.min(speed, 80);
  });

  if (!show) return null;

  return (
    <instancedMesh
      ref={mesh}
      args={[undefined, undefined, count]}
      frustumCulled={false}
    >
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#8a8176" roughness={0.92} metalness={0.08} />
    </instancedMesh>
  );
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function CameraRig() {
  const controls = useRef<OrbitControlsImpl>(null);
  const arriving = useRef(true);
  const selectedId = useSimStore((s) => s.selectedId);
  const focusSerial = useSimStore((s) => s.focusSerial);
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const reduce = useRef(prefersReducedMotion());

  useEffect(() => {
    arriving.current = true;
  }, [selectedId, focusSerial]);

  useFrame((_, dt) => {
    const c = controls.current;
    if (!c) return;
    const d = Math.min(dt, 0.1);
    const k = reduce.current ? 1 : 1 - Math.exp(-3.4 * d);
    const { selectedId: id } = useSimStore.getState();
    const body = bodyById(id);
    const target = c.target;
    const mobile = size.width < 700;

    if (body?.astro) {
      scenePosition(body.astro, simDate(), _pos);
    } else if (body?.id === "sun") {
      _pos.set(0, 0, 0);
    } else {
      _pos.set(0, 1.8, 0);
    }

    const goalDist =
      (body ? body.focusDistance : SYSTEM_FOCUS_DISTANCE) * (mobile ? 1.85 : 1);

    if (arriving.current) {
      if (body?.id === "sun" || !body) {
        _radial.set(0.05, 0.34, 1).normalize();
      } else {
        _radial.copy(_pos);
        if (_radial.lengthSq() < 0.0001) _radial.set(0.42, 0.38, 1);
        _radial.normalize();
      }
      _desired
        .copy(_pos)
        .addScaledVector(_radial, goalDist * 0.62)
        .addScaledVector(_up, goalDist * 0.48);
      camera.position.lerp(_desired, k);
      target.lerp(_pos, k);
      if (camera.position.distanceTo(_desired) < 0.35) arriving.current = false;
    } else {
      _before.copy(target);
      target.lerp(_pos, k);
      _offset.copy(target).sub(_before);
      camera.position.add(_offset);
    }
    c.update();
  });

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={2.2}
      maxDistance={780}
      maxPolarAngle={Math.PI * 0.95}
      minPolarAngle={0.05}
      enablePan
    />
  );
}
