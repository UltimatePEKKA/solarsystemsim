import { Overlay } from "@/components/solar/overlay";
import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";

const SolarCanvas = lazy(() =>
  import("@/components/solar/canvas-app").then((m) => ({
    default: m.SolarCanvas,
  })),
);

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-bg text-fg">
      {mounted ? (
        <Suspense fallback={<VoidFallback />}>
          <SolarCanvas />
        </Suspense>
      ) : (
        <VoidFallback />
      )}
      <Overlay />
    </main>
  );
}

function VoidFallback() {
  return (
    <div className="absolute inset-0 bg-bg">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(154,175,194,0.08),transparent_55%)]" />
    </div>
  );
}
