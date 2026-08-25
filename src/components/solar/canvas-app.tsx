import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import * as THREE from "three";
import { Scene } from "./scene";

export function SolarCanvas() {
  return (
    <div className="absolute inset-0 bg-bg touch-none">
      <Canvas
        camera={{ position: [2, 30, 48], fov: 40, near: 0.08, far: 2500 }}
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor("#050508");
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.08;
        }}
        onPointerMissed={() => {
          /* keep current focus — empty space should not reset */
        }}
        style={{ touchAction: "none" }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
