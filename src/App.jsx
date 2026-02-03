import { useEffect, useRef, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Content from "./components/Content.jsx";
const Project1 = lazy(() => import("./pages/Project1.jsx"));
const Project2 = lazy(() => import("./pages/Project2.jsx"));
const Project3 = lazy(() => import("./pages/Project3.jsx"));

import { FaArrowUp } from "react-icons/fa6";
import { ThemeProvider } from "./ThemeProvider.jsx";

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

  // Reset scroll and header on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    prevScrollPosRef.current = 0;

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
      <div className="bg-primary-background flex flex-col items-center transition-all mx-auto relative overflow-clip">
        <ThemeProvider>
          <Suspense fallback={
            <div className="flex items-center justify-center min-h-screen">
              <div className="text-primary-text text-xl font-mono">Loading...</div>
            </div>
          }>
            <Routes>
              <Route path="/" element={<Content />} />
              <Route path="/projects/project1" element={<Project1 />} />
              <Route path="/projects/project2" element={<Project2 />} />
              <Route path="/projects/project3" element={<Project3 />} />
            </Routes>
          </Suspense>
        </ThemeProvider>

        <footer className="bg-transparent flex flex-col items-center mt-96">
          <div className="">
            <p className="text-xs text-main-text">2025 design by Rstdfisg 🐟🐟</p>
          </div>

          {/* back top top button */}
          <div id="back-to-top-button" className="fixed right-5 z-50">
            <button
              className={`
                rounded-full
                p-3
                bg-white/5
                border-2 border-white/10 
                backdrop-saturate-120 backdrop-blur-sm
                shadow-xl shadow-blue-300/10
                dark:shadow-blue-800/20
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
