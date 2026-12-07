import { useEffect, useRef, useState } from "react";
import { LuHand, LuScissors, LuRotateCcw, LuPlay, LuPause } from "react-icons/lu";

/*
 * Interactive cloth: a JavaScript port of the C++/SFML simulation in
 * github.com/rstdfisg/soft-body, using the same rules:
 *   - a grid of points joined by sticks; every 10th point on the top row is pinned
 *   - Verlet integration with gravity 981 and drag 0.01, fixed dt = 0.01
 *   - one stick-length correction pass per step
 *   - "push": points near the cursor get pushed away from it (prevPos -= 0.1 * (pos - cursor))
 *   - "cut": sticks attached to points near the cursor are removed
 *   - a point that falls far below the view tears its sticks
 * The grid is scaled to fit the container; positions are in CSS pixels.
 */

const DT = 0.01;
const GRAVITY = 981;
const DRAG = 0.01;
const PUSH = 0.1;
const PIN_EVERY = 10;
const SELECT_RADIUS_AT_10PX = Math.sqrt(2000); // original: squared distance < 2000 at 10 px spacing

function buildCloth(width, height) {
  // Aim for ~10 px spacing like the original, capped so phones stay fast.
  // A multiple of 10 columns puts a pinned point at both top corners.
  const cols = Math.max(20, Math.min(80, Math.round((width * 0.8) / 10 / PIN_EVERY) * PIN_EVERY));
  const spacing = (width * 0.8) / cols;
  const rows = Math.max(10, Math.floor((height * 0.6) / spacing));
  const x0 = (width - cols * spacing) / 2;
  const y0 = height * 0.06;

  const n = (cols + 1) * (rows + 1);
  const x = new Float32Array(n);
  const y = new Float32Array(n);
  const px = new Float32Array(n);
  const py = new Float32Array(n);
  const ix = new Float32Array(n);
  const iy = new Float32Array(n);
  const pinned = new Uint8Array(n);
  const nodeEdges = new Int32Array(n * 4).fill(-1); // up to 4 sticks per point

  const ea = [];
  const eb = [];
  const addEdge = (a, b) => {
    const e = ea.length;
    ea.push(a);
    eb.push(b);
    for (const p of [a, b]) {
      for (let k = 0; k < 4; k++) {
        if (nodeEdges[p * 4 + k] === -1) {
          nodeEdges[p * 4 + k] = e;
          break;
        }
      }
    }
  };

  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const i = r * (cols + 1) + c;
      x[i] = px[i] = ix[i] = x0 + c * spacing;
      y[i] = py[i] = iy[i] = y0 + r * spacing;
      if (c > 0) addEdge(i, i - 1);
      if (r > 0) addEdge(i, i - (cols + 1));
      if (r === 0 && c % PIN_EVERY === 0) pinned[i] = 1;
    }
  }
  return {
    n,
    x,
    y,
    px,
    py,
    ix,
    iy,
    pinned,
    nodeEdges,
    ea: Int32Array.from(ea),
    eb: Int32Array.from(eb),
    active: new Uint8Array(ea.length).fill(1),
    rest: spacing,
    radius: SELECT_RADIUS_AT_10PX * (spacing / 10),
    selected: new Uint8Array(n),
  };
}

function cutNode(cloth, i) {
  for (let k = 0; k < 4; k++) {
    const e = cloth.nodeEdges[i * 4 + k];
    if (e !== -1) cloth.active[e] = 0;
  }
}

function step(cloth, width, height, pointer) {
  const { n, x, y, px, py, ix, iy, pinned, selected } = cloth;
  const r2 = cloth.radius * cloth.radius;
  const decay = 1 - DRAG;

  // Points: selection, interaction, Verlet integration, box.
  for (let i = 0; i < n; i++) {
    let sel = 0;
    if (pointer.inside) {
      const dx = x[i] - pointer.x;
      const dy = y[i] - pointer.y;
      sel = dx * dx + dy * dy < r2 ? 1 : 0;
      if (sel && pointer.down) {
        if (pointer.mode === "push") {
          px[i] -= dx * PUSH;
          py[i] -= dy * PUSH;
        } else {
          cutNode(cloth, i);
        }
      }
    }
    selected[i] = sel;

    if (pinned[i]) {
      x[i] = ix[i];
      y[i] = iy[i];
      continue;
    }

    const nx = x[i] + (x[i] - px[i]) * decay;
    const ny = y[i] + (y[i] - py[i]) * decay + GRAVITY * decay * DT * DT;
    px[i] = x[i];
    py[i] = y[i];
    x[i] = nx;
    y[i] = ny;

    if (x[i] > width) {
      x[i] = width;
      px[i] = x[i];
    } else if (x[i] < 0) {
      x[i] = 0;
      px[i] = x[i];
    }
    if (y[i] < 0) {
      y[i] = 0;
      py[i] = y[i];
    } else if (y[i] > 3 * height) {
      cutNode(cloth, i);
    }
  }

  // Sticks: one correction pass, split evenly unless one end is pinned.
  const { ea, eb, active, rest } = cloth;
  for (let e = 0; e < ea.length; e++) {
    if (!active[e]) continue;
    const a = ea[e];
    const b = eb[e];
    const pa = pinned[a];
    const pb = pinned[b];
    if (pa && pb) continue;
    const dx = x[a] - x[b];
    const dy = y[a] - y[b];
    const dist = Math.hypot(dx, dy) || 1e-6;
    const f = (rest - dist) / dist;
    if (pa) {
      x[b] -= dx * f;
      y[b] -= dy * f;
    } else if (pb) {
      x[a] += dx * f;
      y[a] += dy * f;
    } else {
      const ox = dx * f * 0.5;
      const oy = dy * f * 0.5;
      x[a] += ox;
      y[a] += oy;
      x[b] -= ox;
      y[b] -= oy;
    }
  }
}

function draw(ctx, cloth, width, height, colors) {
  ctx.clearRect(0, 0, width, height);
  const { ea, eb, active, x, y, selected, pinned, n } = cloth;

  ctx.lineWidth = 1;
  ctx.strokeStyle = colors.line;
  ctx.beginPath();
  for (let e = 0; e < ea.length; e++) {
    if (!active[e]) continue;
    const a = ea[e];
    const b = eb[e];
    if (selected[a] || selected[b]) continue;
    ctx.moveTo(x[a], y[a]);
    ctx.lineTo(x[b], y[b]);
  }
  ctx.stroke();

  ctx.lineWidth = 1.5;
  ctx.strokeStyle = colors.accent;
  ctx.beginPath();
  for (let e = 0; e < ea.length; e++) {
    if (!active[e]) continue;
    const a = ea[e];
    const b = eb[e];
    if (!(selected[a] || selected[b])) continue;
    ctx.moveTo(x[a], y[a]);
    ctx.lineTo(x[b], y[b]);
  }
  ctx.stroke();

  ctx.fillStyle = colors.accent;
  for (let i = 0; i < n; i++) {
    if (!pinned[i]) continue;
    ctx.beginPath();
    ctx.arc(x[i], y[i], 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function readColors() {
  const s = getComputedStyle(document.documentElement);
  return {
    line: s.getPropertyValue("--color-main-text").trim() || "#1e293b",
    accent: s.getPropertyValue("--color-accent").trim() || "#f59e0b",
  };
}

function ModeButton({ active, onClick, children, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2.5 sm:px-3 sm:py-1.5 text-sm font-semibold transition-colors
        ${active ? "bg-main-text text-primary-background" : "text-main-text hover:bg-accent-soft"}`}
    >
      {children}
    </button>
  );
}

function SoftBodyDemo() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const clothRef = useRef(null);
  const sizeRef = useRef({ w: 0, h: 0 });
  const pointerRef = useRef({ x: 0, y: 0, inside: false, down: false, mode: "push" });
  const visibleRef = useRef(true);
  const runningRef = useRef(true);

  const reducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [mode, setMode] = useState("push");
  const [running, setRunning] = useState(!reducedMotion);

  // On touch screens the cloth only takes over touches after a tap on it, so a
  // swipe across it still scrolls the page. "Done", a tap elsewhere, or scrolling
  // it out of view hands touches back to the page.
  const [engaged, setEngaged] = useState(false);
  const tapRef = useRef(null);
  const coarse = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

  useEffect(() => {
    pointerRef.current.mode = mode;
  }, [mode]);

  // Once it has run, the overlay offers to resume rather than start.
  const [hasRun, setHasRun] = useState(!reducedMotion);
  useEffect(() => {
    runningRef.current = running;
  }, [running]);
  const play = () => {
    setRunning(true);
    setHasRun(true);
  };

  const reset = () => {
    const { w, h } = sizeRef.current;
    if (w && h) clothRef.current = buildCloth(w, h);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas.getContext("2d");
    let colors = readColors();
    let frame = 0;

    const resize = () => {
      const w = wrap.clientWidth;
      const h = Math.round((w * 9) / 16);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Rebuild only when the size really changes (not on every scrollbar flicker).
      if (Math.abs(w - sizeRef.current.w) > 1) {
        sizeRef.current = { w, h };
        clothRef.current = buildCloth(w, h);
      }
      draw(ctx, clothRef.current, w, h, colors);
    };

    const loop = () => {
      frame = requestAnimationFrame(loop);
      if (!visibleRef.current || !runningRef.current || !clothRef.current) return;
      const { w, h } = sizeRef.current;
      step(clothRef.current, w, h, pointerRef.current);
      draw(ctx, clothRef.current, w, h, colors);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    // Scrolling away pauses the simulation for good: it stays paused when it comes
    // back into view, until the reader presses Play. Only a demo that has been on
    // screen gets paused, so one below the fold at page load still starts by itself.
    let seen = false;
    const io = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
      if (entry.isIntersecting) seen = true;
      else {
        setEngaged(false);
        if (seen) setRunning(false);
      }
    });
    io.observe(canvas);

    // Follow the light/dark theme.
    const mo = new MutationObserver(() => {
      colors = readColors();
      if (clothRef.current) draw(ctx, clothRef.current, sizeRef.current.w, sizeRef.current.h, colors);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!engaged) return;
    const onDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) setEngaged(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [engaged]);

  // Pointer input (mouse, pen, and touch).
  const updatePointer = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const p = pointerRef.current;
    p.x = e.clientX - rect.left;
    p.y = e.clientY - rect.top;
    p.inside = true;
  };
  const onPointerDown = (e) => {
    if (e.pointerType === "touch" && !engaged) {
      tapRef.current = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      return;
    }
    updatePointer(e);
    const p = pointerRef.current;
    p.down = true;
    // Right mouse button cuts, like the original.
    p.mode = e.button === 2 ? "cut" : mode;
    canvasRef.current.setPointerCapture?.(e.pointerId);
  };
  const onPointerUp = (e) => {
    const tap = tapRef.current;
    tapRef.current = null;
    if (e.pointerType === "touch" && !engaged) {
      if (tap && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 10 && e.timeStamp - tap.t < 500) setEngaged(true);
      return;
    }
    const p = pointerRef.current;
    p.down = false;
    p.mode = mode;
  };
  const onPointerLeave = (e) => {
    const p = pointerRef.current;
    p.down = false;
    if (e.pointerType === "mouse") p.inside = false;
  };
  const onPointerCancel = () => {
    tapRef.current = null;
    const p = pointerRef.current;
    p.down = false;
    p.inside = false;
  };

  const iconButton =
    "inline-flex size-11 sm:size-9 shrink-0 items-center justify-center rounded-full transition-colors";

  return (
    <figure className="my-6 sm:my-8 -mx-4 sm:mx-0">
      <div className="sm:rounded-2xl border-y sm:border border-line bg-surface shadow-sm p-4 sm:p-5 flex flex-col gap-4">
        {/* Tool */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex items-center gap-1 rounded-full border border-line bg-primary-background p-1"
            role="group"
            aria-label="Tool"
          >
            <ModeButton active={mode === "push"} onClick={() => setMode("push")} label="Push tool">
              <LuHand aria-hidden="true" /> Push
            </ModeButton>
            <ModeButton active={mode === "cut"} onClick={() => setMode("cut")} label="Cut tool">
              <LuScissors aria-hidden="true" /> Cut
            </ModeButton>
          </div>
          <p className="font-mono text-sm text-gray-text">{running ? "Running" : "Paused"}</p>
        </div>

        {/* Cloth */}
        <div
          ref={wrapRef}
          className={`relative w-full overflow-hidden rounded-xl bg-primary-background ring-1
            ${engaged ? "ring-2 ring-accent" : "ring-line"}`}
        >
          <canvas
            ref={canvasRef}
            className={`block w-full cursor-crosshair select-none ${engaged ? "touch-none" : "touch-pan-y"}`}
            role="img"
            aria-label="Interactive cloth simulation. Drag to push the cloth; switch to cut mode or right-click to tear it."
            onPointerDown={onPointerDown}
            onPointerMove={(e) => (e.pointerType !== "touch" || engaged) && updatePointer(e)}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerLeave}
            onPointerCancel={onPointerCancel}
            onContextMenu={(e) => e.preventDefault()}
          />
          {!running && (
            <button
              type="button"
              onClick={play}
              className="absolute inset-0 flex items-center justify-center bg-primary-background/40 text-main-text"
              aria-label={hasRun ? "Resume the simulation" : "Start the simulation"}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-surface border border-line px-4 py-2 font-semibold shadow-sm">
                <LuPlay aria-hidden="true" /> {hasRun ? "Resume" : "Start simulation"}
              </span>
            </button>
          )}
          {running && coarse && !engaged && (
            <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-surface/90 border border-line px-3 py-1 text-xs font-semibold text-main-text shadow-sm">
              Tap to interact
            </span>
          )}
          {engaged && (
            <button
              type="button"
              onClick={() => setEngaged(false)}
              className="absolute top-2 right-2 rounded-full bg-surface/90 border border-line px-3 py-1.5 text-xs font-semibold text-main-text shadow-sm"
            >
              Done
            </button>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={running ? () => setRunning(false) : play}
            aria-label={running ? "Pause" : "Play"}
            className={`${iconButton} bg-main-text text-primary-background hover:bg-accent hover:text-slate-900`}
          >
            {running ? <LuPause aria-hidden="true" /> : <LuPlay aria-hidden="true" />}
          </button>
          <p className="grow text-sm text-gray-text">
            {coarse
              ? `Tap the cloth, then drag to ${mode === "push" ? "push it" : "cut it"}.`
              : `Drag across the cloth to ${mode === "push" ? "push it" : "cut it"}. Right-drag always cuts.`}
          </p>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset the cloth"
            className={`${iconButton} text-main-text hover:bg-accent-soft`}
          >
            <LuRotateCcw aria-hidden="true" />
          </button>
        </div>
      </div>
    </figure>
  );
}

export default SoftBodyDemo;
