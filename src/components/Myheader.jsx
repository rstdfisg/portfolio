import { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { LuMoon, LuSun } from "react-icons/lu";
import { IoMenu } from "react-icons/io5";
import { LuArrowLeftToLine } from "react-icons/lu";
import { createPortal } from "react-dom";
import { ThemeContext } from "../ThemeContext";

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

function Header({ subPage = false }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [showmenu, setShowMenu] = useState(false);
  const toggleMenu = () => setShowMenu(!showmenu);
  const closeMenu = () => setShowMenu(false);
  const activeSection = useActiveSection(!subPage);

  let keyList = (
    <Link
      className={`
              font-mono font-bold
              text-primary-text
              hover:text-primary-text/50
              transition-colors
              `}
      to="/#Projects"
      onClick={closeMenu}
    >
      Home
    </Link>
  );

  if (subPage !== true) {
    keyList = SECTIONS.map((name) => {
      const active = activeSection === name;
      return (
        <a
          key={name}
          href={`#${name}`}
          onClick={closeMenu}
          aria-current={active ? "location" : undefined}
          className={`
              w-fit font-mono font-bold
              border-b-2 transition-colors
              ${active ? "text-main-text border-accent" : "text-primary-text border-transparent hover:text-primary-text/60"}
              `}
        >
          {name}
        </a>
      );
    });
  }

  return (
    <header
      className={`
      fixed top-0 z-50 left-1/2 -translate-x-1/2
      bg-transparent
      transition-all
      w-full
      sm:w-11/12
      `}
      id="site-header"
    >
      <div
        className={`
            flex flex-row items-center sm:justify-around justify-between
            p-2 h-16
            shadow-sm border border-line
            rounded-full backdrop-blur-md
            bg-surface/70`}
      >
        <div className="bg-transparent rounded-full sm:hidden">
          <button
            onClick={toggleMenu}
            aria-label="Open menu"
            aria-expanded={showmenu}
            style={{
              cursor: "pointer",
            }}
            className={`
              bg-transparent p-1 rounded-full transition-all
              active:opacity-70
              text-primary-text
              hover:bg-accent-soft 
              dark:hover:bg-accent-soft`}
          >
            {" "}
            {showmenu ? <></> : <IoMenu className="size-8" />}
          </button>
        </div>

        {/* header for large screen */}
        <div className="hidden sm:flex flex-row p-2 gap-8">{keyList}</div>

        {/* nav bar for small screen */}
        {createPortal(
          <div
            className={`
            ${showmenu ? "left-0" : "-left-100"}
            sm:hidden
            flex flex-col p-4 gap-4 fixed top-0
            shadow-lg border-r border-line
            rounded-r-xl
            backdrop-blur-sm
            backdrop-saturate-120
            bg-surface/95
            h-full w-56
            z-52
            `}
            id="sidebar"
          >
            <button
              onClick={closeMenu}
              aria-label="Close menu"
              style={{
                cursor: "pointer",
              }}
              className={`
                bg-transparent p-1 rounded-full transition-all
                active:opacity-70
                text-primary-text
                hover:bg-blue-200
                dark:hover:bg-accent-soft`}
            >
              <LuArrowLeftToLine className="size-8" />
            </button>
            {keyList}
          </div>,
          document.getElementById("root"),
        )}

        {createPortal(
          <div
            className={`
              ${showmenu ? "" : "hidden"}
              sm:hidden
              z-51
              fixed top-0 left-0 w-full h-full bg-transparent pointer-events-auto
            `}
            id="overlay"
            onClick={closeMenu}
          ></div>,
          document.getElementById("root"),
        )}

        {/* fish logo */}
        <div className="w-16 h-16 fish-move sm:order-first">
          <a href="#" className="w-full h-full" aria-label="Back to top">
            <img src="/fish.svg" alt="" className="scale-100 w-auto h-auto" />
          </a>
        </div>

        {/* light dark mode icon */}
        <div className="flex order-last">
          <div className="bg-transparent rounded-full">
            <button
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              style={{
                cursor: "pointer",
              }}
              className={`
                bg-transparent p-1 rounded-full transition-all
                active:opacity-70
                text-primary-text
                hover:bg-accent-soft 
                dark:hover:bg-accent-soft`}
            >
              {theme === "dark" ? <LuSun className="size-8" /> : <LuMoon className="size-8" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
