import { useEffect, useRef } from "react";

/*
 * Page backdrop: a triangular lattice of dots (a nod to the vortex lattice in the
 * BEC project) with one quantized vortex in it. The lattice itself stays fixed;
 * the vortex bends the dots around it and leaves a dark core, like the density
 * hole of a real vortex. It precesses slowly on a small orbit, as a vortex does
 * in a rotating trap. It drifts toward the mouse pointer, or toward a finger held
 * on the screen, and scrolling winds it up for a moment.
 *
 * Only the top of the page gets it: the dots fade out downward so reading areas
 * stay clean. With "reduce motion" on it draws one still frame.
 */

const SPACING = 28;
const ROW = (SPACING * Math.sqrt(3)) / 2;
const HEIGHT = 1100; // CSS px of page covered; the dots fade to nothing by the bottom
const SWIRL = 2.8; // radians of twist at the core
const SWIRL_RADIUS = 150; // how far the twist reaches
const CORE = 20; // radius of the dark core
const GLOW = 160; // how far the brighter, bigger dots around the vortex reach
const MAX_SPIN = 1.6; // extra twist, as a multiple of SWIRL, that fast scrolling can add
const ORBIT = 26; // radius of the slow precession
const ORBIT_PERIOD = 26; // seconds per precession turn

function palette() {
  const dark = document.documentElement.classList.contains("dark");
  return dark
    ? { dot: [255, 255, 255], alpha: 0.17, boost: 0.6, core: "rgba(251, 191, 36, 0.9)" }
    : { dot: [100, 116, 139], alpha: 0.36, boost: 0.55, core: "rgba(245, 158, 11, 0.95)" };
}

// Where the vortex rests: in the open space beside the name, clear of the
// avatar (right column on desktop, above the text on phones).
function home(w) {
  return w >= 768 ? { x: w * 0.6, y: 190 } : { x: w * 0.8, y: 150 };
}

function VortexBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    let w = 0;
    let colors = palette();
    let center = { x: 0, y: 0 };
    let target = null; // pointer or finger position the vortex is drifting toward
    let spin = 0; // extra twist from scrolling; decays back to 0
    let lastScroll = window.scrollY;
    let visible = true;
    let frame = 0;
    let last = performance.now();
    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, HEIGHT);
      const [r, g, b] = colors.dot;
      const cols = Math.ceil(w / SPACING) + 2;
      const rows = Math.ceil(HEIGHT / ROW) + 1;
      for (let j = 0; j < rows; j++) {
        const y0 = j * ROW;
        const fade = 1 - y0 / HEIGHT;
        if (fade <= 0) break;
        const offset = j % 2 ? SPACING / 2 : 0;
        for (let i = -1; i < cols; i++) {
          const x0 = i * SPACING + offset;
          const dx = x0 - center.x;
          const dy = y0 - center.y;
          const d = Math.hypot(dx, dy);
          const twist = SWIRL * (1 + spin) * Math.exp(-d / SWIRL_RADIUS);
          const c = Math.cos(twist);
          const s = Math.sin(twist);
          const x = center.x + dx * c - dy * s;
          const y = center.y + dx * s + dy * c;
          const hole = 1 - Math.exp(-((d / CORE) ** 2));
          const near = Math.exp(-d / GLOW);
          const a = Math.min((colors.alpha + colors.boost * near) * hole * fade ** 1.5, 0.9);
          if (a < 0.005) continue;
          const size = 2 + 1.4 * near;
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }
      ctx.fillStyle = colors.core;
      ctx.beginPath();
      ctx.arc(center.x, center.y, 3.5, 0, Math.PI * 2);
      ctx.fill();
    };

    const place = (dt) => {
      const h = home(w);
      const angle = (t / ORBIT_PERIOD) * Math.PI * 2;
      const rest = reduced ? h : { x: h.x + ORBIT * Math.cos(angle), y: h.y + ORBIT * Math.sin(angle) };
      const goal = target ?? rest;
      // Ease toward the goal; frame-rate independent.
      const k = 1 - Math.exp(-dt * (target ? 1.6 : 0.8));
      center = { x: center.x + (goal.x - center.x) * k, y: center.y + (goal.y - center.y) * k };
      spin *= Math.exp(-dt * 1.5);
    };

    const resize = () => {
      const nw = canvas.parentElement.clientWidth;
      if (nw === w) return; // the page only grew taller; keep the vortex where it is
      w = nw;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(HEIGHT * dpr);
      canvas.style.width = `${w}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      center = home(w);
      draw();
    };

    const loop = (now) => {
      frame = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (!visible) return;
      t += dt;
      place(dt);
      draw();
    };

    const onPointerMove = (e) => {
      const y = e.clientY + window.scrollY;
      target = y < HEIGHT * 0.8 ? { x: e.clientX, y } : null;
    };
    const onPointerOut = (e) => {
      if (!e.relatedTarget) target = null;
    };

    // Touch screens have no cursor: the vortex follows a finger held on the top of
    // the page (touchmove keeps firing while the page scrolls, unlike pointermove)
    // and goes home when it lifts. All listeners are passive, so scrolling is untouched.
    const onTouch = (e) => {
      const f = e.touches[0];
      if (!f) return;
      const y = f.clientY + window.scrollY;
      target = y < HEIGHT * 0.8 ? { x: f.clientX, y } : null;
    };
    const onTouchEnd = (e) => {
      if (e.touches.length === 0) target = null;
    };

    // "Back to top" in the header winds it all the way up as the page arrives.
    const onSpin = () => {
      spin = MAX_SPIN;
    };

    // Scrolling winds the vortex up a little; it relaxes again when scrolling stops.
    const onScroll = () => {
      const y = window.scrollY;
      spin = Math.min(spin + Math.abs(y - lastScroll) * 0.004, MAX_SPIN);
      lastScroll = y;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement);
    resize();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(canvas);

    const mo = new MutationObserver(() => {
      colors = palette();
      draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    if (!reduced) {
      frame = requestAnimationFrame(loop);
      if (finePointer) {
        window.addEventListener("pointermove", onPointerMove, { passive: true });
        document.addEventListener("pointerout", onPointerOut);
      }
      window.addEventListener("touchstart", onTouch, { passive: true });
      window.addEventListener("touchmove", onTouch, { passive: true });
      window.addEventListener("touchend", onTouchEnd, { passive: true });
      window.addEventListener("touchcancel", onTouchEnd, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("vortex:spin", onSpin);
    }

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("vortex:spin", onSpin);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 block"
      style={{ height: HEIGHT }}
    />
  );
}

export default VortexBackdrop;
