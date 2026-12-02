import { useState, useContext, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { LuMoon, LuSun, LuArrowLeft } from "react-icons/lu";
import { IoMenu } from "react-icons/io5";
import { LuArrowLeftToLine } from "react-icons/lu";
import { createPortal } from "react-dom";
import { ThemeContext } from "../ThemeContext";
import { projects } from "../data/projects";

// Home page sections, in page order. Each must match a section id in Content.jsx.
const SECTIONS = ["About", "Projects", "Experiences", "Skills"];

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
//   compact: the page has scrolled at all (smaller, more solid header)
//   hidden:  scrolling down past the hero hides it; any scroll up shows it again
function useScrollHeader(locked) {
  const [state, setState] = useState({ compact: false, hidden: false });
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
          let hidden = s.hidden;
          if (y < 120 || locked) hidden = false;
          else if (dy > 6) hidden = true;
          else if (dy < -6) hidden = false;
          const compact = y > 8;
          return hidden === s.hidden && compact === s.compact ? s : { hidden, compact };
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

const navLink = (active) =>
  `w-fit font-mono font-bold border-b-2 transition-colors duration-200
   ${active ? "text-main-text border-accent" : "text-primary-text border-transparent hover:text-main-text"}`;

/**
 * Site header.
 * - Home page: section links with scroll spy; the fish swims (a small house quirk).
 * - Project pages (`subPage`): "← Projects" plus the current project's short title;
 *   the fish stays still so it does not distract from reading.
 */
function Header({ subPage = false, title = null }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [showmenu, setShowMenu] = useState(false);
  const toggleMenu = () => setShowMenu(!showmenu);
  const closeMenu = () => setShowMenu(false);
  const activeSection = useActiveSection(!subPage);
  const { compact, hidden } = useScrollHeader(showmenu);

  const backLink = (
    <Link to="/#Projects" onClick={closeMenu} className={`${navLink(false)} inline-flex items-center gap-1.5`}>
      <LuArrowLeft aria-hidden="true" /> Projects
    </Link>
  );

  // Desktop centre of the bar.
  const desktopNav = subPage ? (
    <div className="flex items-center gap-3 min-w-0">
      {backLink}
      {title && (
        <>
          <span className="text-gray-text" aria-hidden="true">/</span>
          <span className="font-mono text-sm text-gray-text truncate max-w-[22rem]" aria-current="page">
            {title}
          </span>
        </>
      )}
    </div>
  ) : (
    <div className="flex flex-row gap-8">
      {SECTIONS.map((name) => {
        const active = activeSection === name;
        return (
          <a
            key={name}
            href={`#${name}`}
            onClick={closeMenu}
            aria-current={active ? "location" : undefined}
            className={navLink(active)}
          >
            {name}
          </a>
        );
      })}
    </div>
  );

  // Mobile side menu.
  const mobileNav = subPage ? (
    <>
      {backLink}
      <p className="font-mono text-xs uppercase tracking-widest text-gray-text pt-2">All projects</p>
      {projects.map((p) => (
        <Link
          key={p.link}
          to={p.link}
          onClick={closeMenu}
          className={`font-mono text-sm leading-snug ${p.short === title ? "text-main-text font-bold" : "text-primary-text"}`}
        >
          {p.short}
        </Link>
      ))}
    </>
  ) : (
    SECTIONS.map((name) => (
      <a key={name} href={`#${name}`} onClick={closeMenu} className={navLink(activeSection === name)}>
        {name}
      </a>
    ))
  );

  const homeHref = subPage ? "/" : "#";
  const Brand = subPage ? Link : "a";
  const brandProps = subPage ? { to: "/" } : { href: homeHref };

  return (
    <header
      id="site-header"
      className={`fixed z-50 left-1/2 -translate-x-1/2 w-full sm:w-11/12 max-w-6xl
        transition-[top,translate] duration-300 ease-out
        ${compact ? "top-0 sm:top-2" : "top-0 sm:top-3"}
        ${hidden ? "-translate-y-[130%]" : "translate-y-0"}`}
    >
      <div
        className={`flex flex-row items-center justify-between px-2 sm:px-5
          rounded-full border border-line backdrop-blur-md transition-all duration-300
          ${compact ? "h-14 bg-surface/90 shadow-md" : "h-16 bg-surface/70 shadow-sm"}`}
      >
        {/* Mobile: menu button */}
        <div className="sm:hidden">
          <button
            onClick={toggleMenu}
            aria-label="Open menu"
            aria-expanded={showmenu}
            className="p-1 rounded-full transition-colors duration-200 active:scale-95 text-primary-text hover:bg-accent-soft cursor-pointer"
          >
            <IoMenu className="size-8" />
          </button>
        </div>

        {/* Brand: RSTDFISG wordmark (desktop) and the fish */}
        <Brand
          {...brandProps}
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
            className="p-1 rounded-full transition-colors duration-200 active:scale-95 text-primary-text hover:bg-accent-soft cursor-pointer"
          >
            {theme === "dark" ? <LuSun className="size-7" /> : <LuMoon className="size-7" />}
          </button>
        </div>
      </div>

      {/* Mobile side menu and its click-away overlay */}
      {createPortal(
        <div
          className={`${showmenu ? "left-0" : "-left-100"}
            sm:hidden flex flex-col p-4 gap-4 fixed top-0 h-full w-60 z-52
            shadow-lg border-r border-line rounded-r-xl backdrop-blur-sm bg-surface/95`}
          id="sidebar"
        >
          <button
            onClick={closeMenu}
            aria-label="Close menu"
            className="w-fit p-1 rounded-full transition-colors active:scale-95 text-primary-text hover:bg-accent-soft cursor-pointer"
          >
            <LuArrowLeftToLine className="size-8" />
          </button>
          <p className="font-mono font-bold tracking-[0.2em] text-sm text-main-text">RSTDFISG</p>
          {mobileNav}
        </div>,
        document.getElementById("root"),
      )}
      {createPortal(
        <div
          className={`${showmenu ? "" : "hidden"} sm:hidden z-51 fixed inset-0 bg-transparent`}
          id="overlay"
          onClick={closeMenu}
        />,
        document.getElementById("root"),
      )}
    </header>
  );
}

export default Header;
