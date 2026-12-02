import { useEffect, useRef, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Content from "./components/Content.jsx";
const Project1 = lazy(() => import("./pages/Project1.jsx"));
const Project2 = lazy(() => import("./pages/Project2.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

import { FaArrowUp } from "react-icons/fa6";
import judyPhoto from "./assets/judy.webp";

function App() {
  const location = useLocation();
  const prevScrollPosRef = useRef(0);
  const timeoutIDRef = useRef(null);

  const goTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  // On page change: jump (no smooth scroll) to the #hash target if there is one,
  // e.g. "/#Projects" from a project page, otherwise to the top.
  // Runs on pathname only, so in-page "#section" anchor clicks keep the
  // browser's own smooth scroll.
  useEffect(() => {
    const hash = window.location.hash;
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) {
      target.scrollIntoView({ behavior: "instant", block: "start" });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    prevScrollPosRef.current = window.scrollY;

    // Clear any pending timeout
    if (timeoutIDRef.current !== null) {
      clearTimeout(timeoutIDRef.current);
      timeoutIDRef.current = null;
    }

    const header = document.getElementById("site-header");
    if (header) {
      header.style.top = "0";
    }
    const backToTopBtn = document.getElementById("back-to-top-button");
    if (backToTopBtn) {
      backToTopBtn.style.bottom = "-70px";
    }
  }, [location.pathname]);

  // sticky header
  useEffect(() => {
    window.onscroll = function () {
      let currentScrollPos = window.pageYOffset;
      if (currentScrollPos > 600) {
        if (prevScrollPosRef.current > currentScrollPos) {
          // Scrolling up - show header
          if (timeoutIDRef.current !== null) {
            clearTimeout(timeoutIDRef.current);
            timeoutIDRef.current = null;
          }
          document.getElementById("site-header").style.top = "0";
        } else {
          // Scrolling down - hide header
          if (timeoutIDRef.current === null) {
            timeoutIDRef.current = setTimeout(() => {
              document.getElementById("site-header").style.top = "-70px";
              timeoutIDRef.current = null;
            }, 700);
          }
        }
      }
      prevScrollPosRef.current = currentScrollPos;

      // hide or show back to top button
      if (currentScrollPos >= 600) {
        document.getElementById("back-to-top-button").style.bottom = "20px";
      } else {
        document.getElementById("back-to-top-button").style.bottom = "-70px";
      }
    };
    return () => {
      window.onscroll = () => {};
    };
  });

  return (
    <>
      <div className="bg-primary-background lattice-bg flex flex-col items-center min-h-screen transition-colors mx-auto relative overflow-clip">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-screen" role="status">
            <div className="flex items-center gap-3 text-gray-text font-mono text-sm">
              <span className="size-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
              Loading…
            </div>
          </div>
        }>
          <Routes>
            <Route path="/" element={<Content />} />
            <Route path="/projects/project1" element={<Project1 />} />
            <Route path="/projects/project2" element={<Project2 />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>

        <footer className="bg-transparent flex flex-col items-center gap-6 mt-32 mb-8 px-4">
          <div className="flex items-center gap-4 rounded-2xl sm:rounded-full bg-surface border border-line shadow-sm pl-1.5 pr-5 sm:pr-6 py-1.5">
            <img
              src={judyPhoto}
              alt="Judy, a tabby and white cat"
              className="size-14 rounded-full object-cover object-[50%_25%]"
            />
            <div className="text-left">
              <p className="font-bold text-main-text text-sm">Judy says hi</p>
              <p className="text-gray-text text-sm">Nice to meet you. Please feed me ♥︎♥︎</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-1 text-xs text-gray-text text-center">
            <p>© {new Date().getFullYear()} Yu MengZhe. All rights reserved.</p>
            <p>Design by Rstdfisg 🐟🐟</p>
          </div>

          {/* back top top button */}
          <div id="back-to-top-button" className="fixed right-5 z-50">
            <button
              className={`
                rounded-full
                p-3
                bg-surface/80
                border border-line
                backdrop-blur-sm
                shadow-md
                inset-0 transition-colors
                text-primary-text
                hover:text-secondary-text 
                active:text-blue-300
                dark:hover:text-blue-300/30 
                dark:active:hover:text-blue-300/20`}
              style={{
                cursor: "pointer",
              }}
              onClick={goTop}
              aria-label="Back to top"
            >
              <FaArrowUp size={25} />
            </button>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
