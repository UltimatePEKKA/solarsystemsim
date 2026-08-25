import { Button } from "@/components/ui/button";
import { SOLAR_BODIES, bodyById } from "@/lib/solar/bodies";
import {
  eclipticOf,
  formatAu,
  formatDeg,
  formatLon,
} from "@/lib/solar/ephemeris";
import {
  formatSpeed,
  sliderToSpeed,
  speedToSlider,
  useSimStore,
} from "@/lib/solar/store";
import { cn } from "@/lib/utils";
import {
  CircleDashed,
  Eye,
  EyeOff,
  Orbit,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

function formatUtc(ms: number) {
  const d = new Date(ms);
  const date = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(d);
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(d);
  return { date, time };
}

function isoDate(ms: number) {
  return new Date(ms).toISOString().slice(0, 10);
}

export function Overlay() {
  const paused = useSimStore((s) => s.paused);
  const speed = useSimStore((s) => s.speed);
  const selectedId = useSimStore((s) => s.selectedId);
  const showLabels = useSimStore((s) => s.showLabels);
  const showOrbits = useSimStore((s) => s.showOrbits);
  const showAsteroids = useSimStore((s) => s.showAsteroids);
  const simTick = useSimStore((s) => Math.floor(s.simTime / 250));
  const simTime = useSimStore.getState().simTime;
  const dateInput = useRef<HTMLInputElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const store = useSimStore.getState();
    store.hydrate();
    store.goNow();
    setLive(true);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const store = useSimStore.getState();
      if (e.code === "Space") {
        e.preventDefault();
        store.togglePaused();
      } else if (e.key === "n" || e.key === "N") {
        store.goNow();
      } else if (e.key === "l" || e.key === "L") {
        store.setShowLabels(!store.showLabels);
      } else if (e.key === "o" || e.key === "O") {
        store.setShowOrbits(!store.showOrbits);
      } else if (e.key === "Escape") {
        store.select(null);
      } else if (e.key === "[") {
        store.setSpeed(store.speed / 1.6);
      } else if (e.key === "]") {
        store.setSpeed(store.speed * 1.6);
      } else if (e.key >= "0" && e.key <= "9") {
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
  const eph = useMemo(() => {
    if (!selected?.astro) return null;
    return eclipticOf(selected.astro, new Date(simTime));
    // simTick is the reactive clock; simTime is read from the store.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [simTick, selectedId]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 text-fg">
      <header className="pointer-events-auto absolute top-0 right-0 left-0 flex flex-wrap items-start justify-between gap-3 p-4 pt-[max(1rem,env(safe-area-inset-top))] pr-[max(1rem,env(safe-area-inset-right))] pl-[max(1rem,env(safe-area-inset-left))] sm:p-5">
        <div className="hud-panel max-w-sm rounded-xl p-4">
          <p className="font-display text-2xl leading-none tracking-tight text-fg">
            Ephemeris
          </p>
          <p className="mt-1 text-xs tracking-[0.16em] text-fg-muted uppercase">
            Live orrery
          </p>
          <button
            type="button"
            className="mt-3 block text-left"
            onClick={() =>
              dateInput.current?.showPicker?.() ?? dateInput.current?.click()
            }
          >
            <p className="font-display text-xl leading-tight tracking-tight tabular-nums sm:text-2xl">
              {live ? date : "\u00a0"}
            </p>
            <p className="mt-0.5 text-xs tracking-[0.12em] text-fg-muted uppercase tabular-nums">
              {live ? `${time} UTC` : "UTC"}
            </p>
          </button>
          {live ? (
            <input
              ref={dateInput}
              type="date"
              value={isoDate(simTime)}
              min="1800-01-01"
              max="2500-12-31"
              aria-label="Jump to date"
              className="sr-only"
              onChange={(e) => {
                const v = e.target.value;
                if (!v) return;
                useSimStore
                  .getState()
                  .setSimTime(Date.parse(`${v}T12:00:00.000Z`));
              }}
            />
          ) : null}
        </div>

        <div className="hud-panel flex min-w-64 flex-col gap-3 rounded-xl p-3">
          <div className="flex items-center gap-2">
            <Button
              variant="quiet"
              size="icon"
              className="size-11 rounded-md"
              aria-label={paused ? "Resume" : "Pause"}
              onClick={() => useSimStore.getState().togglePaused()}
            >
              <span className="relative size-4">
                <Pause
                  className={cn(
                    "absolute inset-0 size-4 transition-[opacity,transform,filter] duration-[var(--motion-fast)] ease-[var(--ease-out)]",
                    paused
                      ? "scale-[0.25] opacity-0 blur-[4px]"
                      : "scale-100 opacity-100 blur-none",
                  )}
                />
                <Play
                  className={cn(
                    "absolute inset-0 size-4 transition-[opacity,transform,filter] duration-[var(--motion-fast)] ease-[var(--ease-out)]",
                    paused
                      ? "ml-px scale-100 opacity-100 blur-none"
                      : "scale-[0.25] opacity-0 blur-[4px]",
                  )}
                />
              </span>
            </Button>
            <Button
              variant="quiet"
              size="sm"
              className="rounded-md"
              onClick={() => useSimStore.getState().goNow()}
            >
              <RotateCcw className="size-3.5" />
              Now
            </Button>
            <p className="ml-auto text-xs tracking-wide text-fg-muted tabular-nums">
              {formatSpeed(speed)}
            </p>
          </div>

          <label className="flex flex-col gap-2">
            <span className="sr-only">Simulation speed</span>
            <input
              className="speed-slider w-full"
              type="range"
              min={0}
              max={1}
              step={0.001}
              value={speedToSlider(speed)}
              onChange={(e) =>
                useSimStore.getState().setSpeed(sliderToSpeed(Number(e.target.value)))
              }
            />
          </label>

          <div className="flex flex-wrap gap-1">
            {[
              { label: "1 d", value: 1 },
              { label: "7 d", value: 7 },
              { label: "30 d", value: 30 },
              { label: "1 y", value: 365.25 },
            ].map((p) => (
              <Button
                key={p.label}
                size="sm"
                variant="ghost"
                className={cn(
                  "h-8 rounded-sm px-2 text-xs tracking-wide text-fg-muted",
                  Math.abs(speed - p.value) / p.value < 0.08 && "text-fg",
                )}
                onClick={() => useSimStore.getState().setSpeed(p.value)}
              >
                {p.label}
              </Button>
            ))}
          </div>

          <div className="flex gap-1">
            {[
              { label: "−10 y", days: -3652.5 },
              { label: "−1 y", days: -365.25 },
              { label: "+1 y", days: 365.25 },
              { label: "+10 y", days: 3652.5 },
            ].map((j) => (
              <Button
                key={j.label}
                size="sm"
                variant="ghost"
                className="h-8 flex-1 rounded-sm px-1 text-xs tracking-wide text-fg-muted"
                onClick={() => useSimStore.getState().jumpDays(j.days)}
              >
                {j.label}
              </Button>
            ))}
          </div>

          <div className="flex gap-1">
            <Toggle
              pressed={showLabels}
              onPressed={() => useSimStore.getState().setShowLabels(!showLabels)}
              label="Labels"
              icon={showLabels ? Eye : EyeOff}
            />
            <Toggle
              pressed={showOrbits}
              onPressed={() => useSimStore.getState().setShowOrbits(!showOrbits)}
              label="Orbits"
              icon={Orbit}
            />
            <Toggle
              pressed={showAsteroids}
              onPressed={() =>
                useSimStore.getState().setShowAsteroids(!showAsteroids)
              }
              label="Belt"
              icon={CircleDashed}
            />
          </div>
        </div>
      </header>

      <nav
        className="pointer-events-auto absolute right-0 bottom-0 left-0 overflow-x-auto p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        aria-label="Bodies"
      >
        <div className="mx-auto flex min-w-max justify-center gap-1 lg:min-w-0 lg:flex-wrap">
          <Chip
            label="System"
            active={selectedId === null}
            onClick={() => useSimStore.getState().select(null)}
          />
          {SOLAR_BODIES.map((b) => (
            <Chip
              key={b.id}
              label={b.name}
              color={b.color}
              active={selectedId === b.id}
              onClick={() => useSimStore.getState().select(b.id)}
            />
          ))}
        </div>
      </nav>

      {selected ? (
        <aside className="pointer-events-auto absolute right-4 bottom-20 hidden w-80 lg:block">
          <article className="hud-panel rounded-xl p-4">
            <p className="text-xs tracking-[0.18em] text-fg-muted uppercase">
              {selected.kindLabel}
            </p>
            <h2 className="font-display mt-1 text-3xl leading-none tracking-tight">
              {selected.name}
            </h2>
            {eph ? (
              <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
                <Stat label="Distance" value={formatAu(eph.distanceAu)} />
                <Stat label="Speed" value={`${eph.speedKmS.toFixed(2)} km/s`} />
                <Stat label="Ecliptic λ" value={formatLon(eph.longitudeDeg)} />
                <Stat label="Ecliptic β" value={formatDeg(eph.latitudeDeg)} />
              </dl>
            ) : (
              <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
                <Stat label="Distance" value="—" />
                <Stat label="Center" value="Barycenter ~0" />
              </dl>
            )}
            <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-border pt-3 text-sm">
              {selected.stats.map((s) => (
                <Stat key={s.label} label={s.label} value={s.value} />
              ))}
            </dl>
            <p className="mt-3 text-sm leading-relaxed text-pretty text-fg-muted">
              {selected.fact}
            </p>
            <p className="mt-3 text-xs tracking-wide text-fg-subtle">
              Sizes exaggerated. Distances and angles are true to scale.
            </p>
          </article>
        </aside>
      ) : null}

      {selected ? (
        <aside className="pointer-events-auto absolute right-3 bottom-20 left-3 lg:hidden">
          <article className="hud-panel rounded-xl p-3">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-xs tracking-[0.16em] text-fg-muted uppercase">
                  {selected.kindLabel}
                </p>
                <h2 className="font-display text-2xl leading-none tracking-tight">
                  {selected.name}
                </h2>
              </div>
              {eph ? (
                <p className="text-xs text-fg-muted tabular-nums">
                  {formatAu(eph.distanceAu)}
                </p>
              ) : null}
            </div>
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-fg-muted">
              {selected.fact}
            </p>
          </article>
        </aside>
      ) : null}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs tracking-[0.14em] text-fg-subtle uppercase">
        {label}
      </dt>
      <dd className="mt-0.5 tabular-nums">{value}</dd>
    </div>
  );
}

function Chip({
  label,
  color,
  active,
  onClick,
}: {
  label: string;
  color?: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex h-11 items-center gap-2 rounded-md px-3 text-xs tracking-[0.12em] uppercase",
        "hud-panel transition-colors duration-[var(--motion-quick)]",
        active ? "text-fg" : "text-fg-muted",
      )}
    >
      {color ? (
        <span
          className="size-1.5 rounded-full"
          style={{ backgroundColor: color }}
          aria-hidden
        />
      ) : null}
      {label}
    </button>
  );
}

function Toggle({
  pressed,
  onPressed,
  label,
  icon: Icon,
}: {
  pressed: boolean;
  onPressed: () => void;
  label: string;
  icon: typeof Eye;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onPressed}
      className={cn(
        "flex h-9 flex-1 items-center justify-center gap-1.5 rounded-sm text-xs tracking-wide",
        "transition-colors duration-[var(--motion-quick)]",
        pressed ? "bg-fg/10 text-fg" : "text-fg-muted hover:text-fg",
      )}
    >
      <Icon className="size-3.5" />
      {label}
    </button>
  );
}
