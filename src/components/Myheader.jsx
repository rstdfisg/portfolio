import { useState, useContext, useEffect, useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { LuMoon, LuSun, LuArrowLeft, LuArrowUp } from "react-icons/lu";
import { IoMenu } from "react-icons/io5";
import { ThemeContext } from "../ThemeContext";
import { projects } from "../data/projects";

// Home page sections, in page order. Each must match a section id in Content.jsx.
const SECTIONS = ["About", "Projects", "Experiences", "Skills"];

const PILL_WIDTH = 216; // px; fits the fish ring plus a section or project name
const RING_R = 17;
const RING_C = 2 * Math.PI * RING_R;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Scroll spy: the active section is the last one whose top has passed
// a line a third of the way down the viewport.
function useActiveSection(enabled) {
  const [active, setActive] = useState(SECTIONS[0]);

  useEffect(() => {
    if (!enabled) return;
    const update = () => {
      const line = window.innerHeight / 3;
      let current = SECTIONS[0];
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // At the very bottom the last section may never reach the line.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = SECTIONS[SECTIONS.length - 1];
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [enabled]);

  return active;
}

// Header state from scrolling:
//   compact: the page has scrolled at all (the glass frosts over content)
//   pill:    scrolling down past the hero shrinks the bar to a pill; any scroll
//            up, or getting back near the top, opens it out again
function useScrollHeader(locked) {
  const [state, setState] = useState({ compact: false, pill: false });
  const last = useRef(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const dy = y - last.current;
        setState((s) => {
          let pill = s.pill;
          if (y < 120) pill = false;
          else if (!locked && dy > 6) pill = true;
          else if (!locked && dy < -6) pill = false;
          const compact = y > 8;
          return pill === s.pill && compact === s.compact ? s : { pill, compact };
        });
        if (Math.abs(dy) > 6 || y < 120) last.current = y;
      });
    };
    last.current = window.scrollY;
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [locked]);

  return state;
}

// Full width of the bar for the current window: edge to edge on phones,
// 11/12 of the window up to 72rem above that. A number so width can animate.
function useBarWidth() {
  const measure = () => {
    const vw = document.documentElement.clientWidth;
    return vw < 640 ? vw : Math.min((vw * 11) / 12, 1152);
  };
  const [width, setWidth] = useState(measure);
  useEffect(() => {
    const onResize = () => setWidth(measure());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return width;
}

// Reading progress, 0 to 1, handed to `apply` on every scroll frame. It writes
// straight to the DOM (the ring and the line), so scrolling re-renders nothing.
function useScrollProgress(apply) {
  const applyRef = useRef(apply);
  useLayoutEffect(() => {
    applyRef.current = apply;
  });
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      applyRef.current(max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
}

const linkColor = (active) =>
  `font-mono font-bold transition-colors duration-200 ${active ? "text-main-text" : "text-primary-text hover:text-main-text"}`;

const iconButton =
  "p-1 rounded-full transition-colors duration-200 active:scale-95 text-primary-text hover:bg-accent-soft cursor-pointer";

/**
 * Site header: one glass bar that changes shape with scrolling.
 * - Top of the page: the full bar (wordmark, swimming fish, links, theme toggle).
 *   On the home page an amber underline slides between section links.
 * - Scrolling down: it shrinks into a pill showing where you are, with a reading
 *   progress ring around the fish. Tap the fish to swim back to the top; tap the
 *   name to open the menu. Scrolling up opens the full bar again.
 * - The menu (from the pill, or the menu button on phones) lists the sections or
 *   projects, "Back to top", and the theme toggle.
 * Project pages (`subPage`) show "← Projects" and the project's short title, and
 * a thin progress line along the bottom of the full bar.
 */
function Header({ subPage = false, title = null }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const [diving, setDiving] = useState(false);
  const activeSection = useActiveSection(!subPage);
  const { compact, pill } = useScrollHeader(menuOpen);
  const barWidth = useBarWidth();

  const headerRef = useRef(null);
  const ringRef = useRef(null);
  const lineRef = useRef(null);
  const navRef = useRef(null);
  const underlineRef = useRef(null);
  const linkRefs = useRef({});

  const closeMenu = () => setMenuOpen(false);
  const pillLabel = subPage ? title || "Projects" : activeSection;

  useScrollProgress((p) => {
    if (ringRef.current) ringRef.current.style.strokeDashoffset = String(RING_C * (1 - p));
    if (lineRef.current) lineRef.current.style.transform = `scaleX(${p})`;
  });

  // Slide the underline to the active link (home page, desktop).
  useLayoutEffect(() => {
    const el = linkRefs.current[activeSection];
    const bar = underlineRef.current;
    if (!el || !bar) return;
    bar.style.left = `${el.offsetLeft}px`;
    bar.style.width = `${el.offsetWidth}px`;
  }, [activeSection, barWidth, subPage]);

  // Close the menu on a tap outside it or on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e) => {
      if (!headerRef.current?.contains(e.target)) setMenuOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Back to the top: the fish turns and swims up, the page follows, and the
  // backdrop vortex winds up as it arrives.
  const goTop = (e) => {
    e?.preventDefault();
    closeMenu();
    const reduced = reducedMotion();
    if (!reduced) {
      setDiving(true);
      setTimeout(() => setDiving(false), 700);
    }
    window.dispatchEvent(new Event("vortex:spin"));
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  const backLink = (
    <Link to="/#Projects" onClick={closeMenu} className={`${linkColor(false)} inline-flex items-center gap-1.5`}>
      <LuArrowLeft aria-hidden="true" /> Projects
    </Link>
  );

  // Desktop centre of the full bar.
  const desktopNav = subPage ? (
    <div className="flex items-center gap-3 min-w-0">
      {backLink}
      {title && (
        <>
          <span className="text-gray-text" aria-hidden="true">
            /
          </span>
          <span className="font-mono text-sm text-gray-text truncate max-w-[22rem]" aria-current="page">
            {title}
          </span>
        </>
      )}
    </div>
  ) : (
    <div ref={navRef} className="relative flex flex-row gap-8 pb-1">
      {SECTIONS.map((name) => {
        const active = activeSection === name;
        return (
          <a
            key={name}
            ref={(el) => (linkRefs.current[name] = el)}
            href={`#${name}`}
            aria-current={active ? "location" : undefined}
            className={linkColor(active)}
          >
            {name}
          </a>
        );
      })}
      <span
        ref={underlineRef}
        aria-hidden="true"
        className="absolute bottom-0 h-0.5 rounded-full bg-accent transition-[left,width] duration-300 ease-out"
      />
    </div>
  );

  // Menu list, shared by the pill and the phone menu button.
  const menuItems = subPage ? (
    <>
      {backLink}
      <p className="font-mono text-xs uppercase tracking-widest text-gray-text pt-1">All projects</p>
      {projects.map((p) => (
        <Link
          key={p.link}
          to={p.link}
          onClick={closeMenu}
          aria-current={p.short === title ? "page" : undefined}
          className={`font-mono text-sm leading-snug ${p.short === title ? "text-main-text font-bold" : "text-primary-text"}`}
        >
          {p.short}
        </Link>
      ))}
    </>
  ) : (
    SECTIONS.map((name) => (
      <a
        key={name}
        href={`#${name}`}
        onClick={closeMenu}
        aria-current={activeSection === name ? "location" : undefined}
        className={`${linkColor(activeSection === name)} flex items-center justify-between`}
      >
        {name}
        {activeSection === name && <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />}
      </a>
    ))
  );

  const Brand = subPage ? Link : "a";
  const brandProps = subPage ? { to: "/" } : { href: "#" };
  const width = pill ? PILL_WIDTH : barWidth;

  return (
    <header
      ref={headerRef}
      id="site-header"
      className={`fixed z-50 left-1/2 -translate-x-1/2 transition-[top] duration-300 ease-out
        ${pill ? "top-2 sm:top-3" : compact ? "top-0 sm:top-2" : "top-0 sm:top-3"}`}
      style={{ width: barWidth }}
    >
      <div
        className={`relative mx-auto overflow-hidden rounded-full liquid-glass
          ${pill ? "h-12" : "h-16"}
          ${compact || pill ? "[--glass-tint:60%] [--glass-blur:14px]" : ""}`}
        style={{
          width,
          // Width and height spring into the pill; the glass keeps its own fade.
          transition: [
            "width 450ms cubic-bezier(0.32, 0.72, 0, 1)",
            "height 450ms cubic-bezier(0.32, 0.72, 0, 1)",
            "backdrop-filter 300ms ease-out",
            "-webkit-backdrop-filter 300ms ease-out",
            "background-color 300ms ease-out",
          ].join(", "),
        }}
      >
        {/* Full bar. Kept at full width and centred, so shrinking clips it from both sides. */}
        <div
          className={`absolute top-0 left-1/2 -translate-x-1/2 h-16 flex flex-row items-center justify-between px-2 sm:px-5
            transition-opacity duration-200 ${pill ? "opacity-0 invisible" : "opacity-100"}`}
          style={{ width: barWidth }}
          aria-hidden={pill}
        >
          {/* Phone: menu button */}
          <div className="sm:hidden">
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className={iconButton}
            >
              <IoMenu className="size-8" />
            </button>
          </div>

          {/* Brand: RSTDFISG wordmark (desktop) and the fish */}
          <Brand
            {...brandProps}
            onClick={subPage ? undefined : goTop}
            aria-label={subPage ? "Home" : "Back to top"}
            className="flex items-center gap-2 sm:order-first shrink-0"
          >
            <span className="hidden sm:inline font-mono font-bold tracking-[0.2em] text-sm text-main-text">
              RSTDFISG
            </span>
            {/* On the home page the fish swims inside its own pond so it never covers the wordmark. */}
            <span className={`relative block ${subPage ? "w-12" : "w-12 sm:w-[10.5rem]"} h-12`}>
              <img
                src="/fish.svg"
                alt=""
                className={`absolute top-0 h-12 w-12 ${subPage ? "left-0" : "left-0 sm:left-6 fish-move"}`}
              />
            </span>
          </Brand>

          {/* Desktop navigation */}
          <nav className="hidden sm:flex items-center min-w-0 px-4" aria-label="Main">
            {desktopNav}
          </nav>

          {/* Theme toggle */}
          <div className="flex order-last">
            <button
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className={iconButton}
            >
              {theme === "dark" ? <LuSun className="size-7" /> : <LuMoon className="size-7" />}
            </button>
          </div>

          {/* Project pages: reading progress along the bottom edge */}
          {subPage && (
            <span
              ref={lineRef}
              aria-hidden="true"
              className="absolute bottom-1.5 left-10 right-10 h-0.5 rounded-full bg-accent origin-left"
              style={{ transform: "scaleX(0)" }}
            />
          )}
        </div>

        {/* Pill: progress ring with the fish, and where you are */}
        <div
          className={`absolute inset-0 flex items-center gap-1.5 pl-1 pr-2 transition-opacity duration-200
            ${pill ? "opacity-100 delay-150" : "opacity-0 invisible"}`}
          aria-hidden={!pill}
        >
          <button
            onClick={goTop}
            aria-label="Back to top"
            className="relative size-10 shrink-0 rounded-full cursor-pointer active:scale-95 transition-transform"
          >
            <svg viewBox="0 0 40 40" className="absolute inset-0 size-10 -rotate-90" aria-hidden="true">
              <circle cx="20" cy="20" r={RING_R} fill="none" strokeWidth="2.5" className="stroke-line" />
              <circle
                ref={ringRef}
                cx="20"
                cy="20"
                r={RING_R}
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="stroke-accent"
                style={{ strokeDasharray: RING_C, strokeDashoffset: RING_C }}
              />
            </svg>
            <img src="/fish.svg" alt="" className={`absolute inset-1.5 size-7 ${diving ? "fish-dive" : ""}`} />
          </button>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={`${pillLabel}. ${menuOpen ? "Close menu" : "Open menu"}`}
            aria-expanded={menuOpen}
            className="flex grow min-w-0 items-center justify-between gap-2 h-10 pl-1 pr-2 rounded-full cursor-pointer hover:bg-accent-soft transition-colors"
          >
            <span key={pillLabel} className="font-mono text-sm font-bold text-main-text truncate pill-label">
              {pillLabel}
            </span>
            <IoMenu className="size-5 shrink-0 text-primary-text" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Menu */}
      <div
        className={`absolute top-full mt-2 left-1/2 -translate-x-1/2 w-60 rounded-3xl liquid-glass [--glass-tint:75%] [--glass-blur:18px]
          origin-top transition-[opacity,transform] duration-200 ease-out
          ${menuOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 invisible pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col gap-3 p-5" aria-label="Menu">
          {menuItems}
          <div className="flex items-center justify-between border-t border-line pt-3 mt-1">
            <button
              onClick={goTop}
              className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-accent-text cursor-pointer"
            >
              <LuArrowUp aria-hidden="true" /> Back to top
            </button>
            <button
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className={iconButton}
            >
              {theme === "dark" ? <LuSun className="size-5" /> : <LuMoon className="size-5" />}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
