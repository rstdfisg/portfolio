import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { LuMoon, LuSun } from "react-icons/lu";
import { IoMenu } from "react-icons/io5";
import { LuArrowLeftToLine } from "react-icons/lu";
import { createPortal } from "react-dom";
import { ThemeContext } from "../ThemeContext";

function Header({ subPage = false }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [showmenu, setShowMenu] = useState(false);
  const toggleMenu = () => setShowMenu(!showmenu);

  let keyList = (
    <Link
      className={`
              font-mono font-bold
              text-primary-text
              hover:text-primary-text/50
              transition-colors
              `}
      to="/"
      onClick={() =>
        setTimeout(() => {
          const targetSection = document.getElementById("Projects");
          targetSection.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 100)
      }
    >
      Home
    </Link>
  );

  if (subPage !== true) {
    const sectionNames = ["About", "Experiences", "Projects", "Skills"];
    const sectionHref = ["#", "#Experiences", "#Projects", "#Skills"];
    keyList = sectionNames.map((items, index) => {
      return (
        <a
          key={`${items}${index}`}
          href={sectionHref[index]}
          onClick={toggleMenu}
          className={`
              font-mono font-bold
              text-primary-text
              hover:text-primary-text/50
              transition-colors
              `}
        >
          {items}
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
            shadow-xl shadow-blue-300/20 ring-1 ring-black/5
            rounded-full backdrop-blur-sm
            backdrop-saturate-120
            border-2 border-white/10 
            dark:shadow-blue-800/10
            bg-white/5`}
      >
        <div className="bg-transparent rounded-full sm:hidden">
          <button
            onClick={toggleMenu}
            style={{
              cursor: "pointer",
            }}
            className={`
              bg-transparent p-1 rounded-full transition-all
              active:opacity-70
              text-primary-text
              hover:bg-blue-200 
              dark:hover:bg-blue-300/30`}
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
            shadow-xl shadow-blue-300/20 ring-1 ring-black/5
            rounded-r-xl
            backdrop-blur-sm
            backdrop-saturate-120
            border-2 border-white/10
            dark:shadow-blue-800/10
            bg-white/5
            h-full w-56
            z-52
            `}
            id="sidebar"
          >
            <button
              onClick={toggleMenu}
              style={{
                cursor: "pointer",
              }}
              className={`
                bg-transparent p-1 rounded-full transition-all
                active:opacity-70
                text-primary-text
                hover:bg-blue-200 
                dark:hover:bg-blue-300/30`}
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
              z-51
              fixed top-0 left-0 w-full h-full bg-transparent pointer-events-auto
            `}
            id="overlay"
            onClick={toggleMenu}
          ></div>,
          document.getElementById("root"),
        )}

        {/* fish logo */}
        <div className="w-16 h-16 fish-move sm:order-first">
          <a href="#" className="w-full h-full">
            <img src="/fish.svg" alt="fish logo" className="scale-100 w-auto h-atuo " />
          </a>
        </div>

        {/* light dark mode icon */}
        <div className="flex order-last">
          <div className="bg-transparent rounded-full">
            <button
              onClick={toggleTheme}
              style={{
                cursor: "pointer",
              }}
              className={`
                bg-transparent p-1 rounded-full transition-all
                active:opacity-70
                text-primary-text
                hover:bg-blue-200 
                dark:hover:bg-blue-300/30`}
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
