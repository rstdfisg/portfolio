import { useEffect, useMemo, useRef, useState } from "react";
import { LuPlay, LuPause, LuRotateCcw } from "react-icons/lu";

/*
 * Playback of precomputed simulation snapshots from github.com/rstdfisg/bec-vortex-lattice.
 * Frames live in /public/bec/omega_<w>/{density,phase}_NNN.webp with a manifest.json
 * (times, vortex counts, simulation metadata) written by `bec_vortex_lattice render`.
 */

const RUNS = ["0.6", "0.7", "0.8"];
const BASE_FPS = 12;
const SPEEDS = [0.5, 1, 2, 4];
const pad = (i) => String(i).padStart(3, "0");
const frameUrl = (omega, kind, i) => `/bec/omega_${omega}/${kind}_${pad(i)}.webp`;

function useManifests() {
  const [manifests, setManifests] = useState({});
  useEffect(() => {
    let cancelled = false;
    Promise.all(
      RUNS.map((w) =>
        fetch(`/bec/omega_${w}/manifest.json`)
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null)
          .then((m) => [w, m]),
      ),
    ).then((entries) => {
      if (!cancelled) setManifests(Object.fromEntries(entries.filter(([, m]) => m)));
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return manifests;
}

// Warm the browser cache so scrubbing does not flicker.
function usePreload(omega, frames) {
  useEffect(() => {
    if (!frames) return;
    const imgs = [];
    for (let i = 0; i < frames; i++) {
      for (const kind of ["density", "phase"]) {
        const img = new Image();
        img.decoding = "async";
        img.src = frameUrl(omega, kind, i);
        imgs.push(img);
      }
    }
    return () => imgs.forEach((img) => (img.src = ""));
  }, [omega, frames]);
}

function VortexChart({ manifests, omega, frame }) {
  // The SVG stretches to the box (fixed height, any width); strokes stay crisp via
  // non-scaling-stroke, and the axis labels are HTML so they stay readable on phones.
  const W = 1000;
  const H = 100;
  const series = RUNS.filter((w) => manifests[w]).map((w) => ({ w, m: manifests[w] }));
  const tMax = Math.max(...series.map(({ m }) => m.times[m.times.length - 1]), 1);
  const vMax = Math.max(...series.flatMap(({ m }) => m.vortices), 1);
  const x = (t) => (t / tMax) * W;
  const y = (v) => H - (v / vMax) * (H - 4) - 2;
  const cur = manifests[omega];
  const curLeft = cur ? (cur.times[frame] / tMax) * 100 : 0;
  const curTop = cur ? (y(cur.vortices[frame]) / H) * 100 : 0;

  return (
    <div className="grid grid-cols-[auto_1fr] gap-x-2 text-[11px] font-mono text-gray-text">
      <div className="flex flex-col justify-between items-end h-28 py-0.5">
        <span>{vMax}</span>
        <span>0</span>
      </div>
      <div className="relative h-28 border-l border-b border-line">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full overflow-visible"
          role="img"
          aria-label="Number of vortices over time for each rotation speed"
        >
          {series.map(({ w, m }) => (
            <polyline
              key={w}
              fill="none"
              vectorEffect="non-scaling-stroke"
              strokeWidth={w === omega ? 2.5 : 1.5}
              strokeLinejoin="round"
              className={w === omega ? "stroke-accent" : "stroke-gray-text/40"}
              points={m.times.map((t, i) => `${x(t).toFixed(1)},${y(m.vortices[i]).toFixed(1)}`).join(" ")}
            />
          ))}
        </svg>
        {cur && (
          <span
            aria-hidden="true"
            className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-2 ring-surface"
            style={{ left: `${curLeft}%`, top: `${curTop}%` }}
          />
        )}
      </div>
      <span />
      <div className="flex justify-between pt-1">
        <span>t = 0</span>
        <span>t = {Math.round(tMax)}</span>
      </div>
    </div>
  );
}

function BecTimeline() {
  const manifests = useManifests();
  const [omega, setOmega] = useState("0.7");
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const rootRef = useRef(null);
  const visibleRef = useRef(true);

  const m = manifests[omega];
  const frames = m?.frames ?? 0;
  usePreload(omega, frames);

  // Scrolling away pauses playback; it stays paused until the reader presses Play.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      visibleRef.current = e.isIntersecting;
      if (!e.isIntersecting) setPlaying(false);
    });
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !frames) return;
    const id = setInterval(
      () => {
        if (!visibleRef.current) return;
        setFrame((f) => {
          if (f + 1 >= frames) {
            setPlaying(false);
            return f;
          }
          return f + 1;
        });
      },
      1000 / (BASE_FPS * speed),
    );
    return () => clearInterval(id);
  }, [playing, speed, frames]);

  const switchOmega = (w) => {
    setOmega(w);
    setFrame((f) => Math.min(f, (manifests[w]?.frames ?? 1) - 1));
  };

  const togglePlay = () => {
    if (!playing && frame >= frames - 1) setFrame(0);
    setPlaying((p) => !p);
  };

  const meta = m?.meta;
  const caption = useMemo(() => {
    if (!meta) return null;
    return `${meta.N} × ${meta.N} grid, dt = ${meta.dt}, damping γ = ${meta.params.gamma}, simulated with ${meta.backend}.`;
  }, [meta]);

  // Until the manifests arrive the full player is drawn with frame 0 as a poster,
  // so nothing changes size when the data lands.
  return (
    <figure ref={rootRef} className="my-6 sm:my-8 -mx-4 sm:mx-0">
      <div className="sm:rounded-2xl border-y sm:border border-line bg-surface shadow-sm p-4 sm:p-5 flex flex-col gap-4">
        {/* Rotation speed */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex items-center gap-1 rounded-full border border-line bg-primary-background p-1"
            role="group"
            aria-label="Rotation speed"
          >
            {RUNS.map((w) => (
              <button
                key={w}
                type="button"
                aria-pressed={w === omega}
                onClick={() => switchOmega(w)}
                className={`rounded-full px-3.5 py-2.5 sm:px-3 sm:py-1 text-sm font-mono font-semibold transition-colors
                  ${w === omega ? "bg-main-text text-primary-background" : "text-main-text hover:bg-accent-soft"}`}
              >
                Ω = {w}
              </button>
            ))}
          </div>
          <p className="font-mono text-sm text-main-text">
            t = {m ? Math.round(m.times[frame]) : 0}
            <span className="text-gray-text"> · </span>
            {m ? m.vortices[frame] : 0} vortices
          </p>
        </div>

        {/* Density and phase */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          {["density", "phase"].map((kind) => (
            <div key={kind} className="flex flex-col gap-1.5">
              <div className="aspect-square overflow-hidden rounded-xl bg-[#020617]">
                <img
                  src={frameUrl(omega, kind, frame)}
                  alt={`${kind === "density" ? "Density" : "Phase"} of the condensate at t = ${m ? Math.round(m.times[frame]) : 0}`}
                  className="w-full h-full object-cover"
                  draggable="false"
                />
              </div>
              <p className="text-xs text-gray-text text-center">
                {kind === "density"
                  ? "Density |ψ|²: vortex cores are dark holes"
                  : "Phase of ψ: each vortex is where all colours meet"}
              </p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pause" : "Play"}
            className="inline-flex size-11 sm:size-9 shrink-0 items-center justify-center rounded-full bg-main-text text-primary-background hover:bg-accent hover:text-slate-900 transition-colors"
          >
            {playing ? <LuPause aria-hidden="true" /> : <LuPlay aria-hidden="true" />}
          </button>
          <input
            type="range"
            min={0}
            max={Math.max(frames - 1, 0)}
            value={frame}
            onChange={(e) => {
              setPlaying(false);
              setFrame(Number(e.target.value));
            }}
            aria-label="Simulation time"
            className="grow h-11 sm:h-auto accent-[var(--color-accent)] cursor-pointer"
          />
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setFrame(0);
            }}
            aria-label="Back to the start"
            className="inline-flex size-11 sm:size-9 shrink-0 items-center justify-center rounded-full text-main-text hover:bg-accent-soft transition-colors"
          >
            <LuRotateCcw aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1" role="group" aria-label="Playback speed">
            <span className="text-xs text-gray-text mr-1">Speed</span>
            {SPEEDS.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={s === speed}
                onClick={() => setSpeed(s)}
                className={`rounded-full min-w-11 min-h-11 px-2.5 sm:min-w-0 sm:min-h-0 sm:py-0.5 text-xs font-mono font-semibold transition-colors
                  ${s === speed ? "bg-accent-soft text-accent-text" : "text-gray-text hover:text-main-text"}`}
              >
                {s}×
              </button>
            ))}
          </div>
        </div>

        {/* Vortex count over time */}
        <div className="flex flex-col gap-1">
          <p className="text-xs font-semibold text-main-text">Number of vortices over time</p>
          <VortexChart manifests={manifests} omega={omega} frame={frame} />
          <p className="text-xs text-gray-text">Highlighted: Ω = {omega}. Faster rotation ends with more vortices.</p>
        </div>
      </div>
      <figcaption className="px-4 sm:px-0 pt-2 text-sm text-gray-text min-h-[4.25rem] sm:min-h-12">{caption}</figcaption>
    </figure>
  );
}

export default BecTimeline;
