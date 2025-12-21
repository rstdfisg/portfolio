import { useEffect, useState } from "react";

import Header from "./components/Myheader.jsx";
import Content from "./components/Content.jsx";

import { FaArrowUp } from "react-icons/fa6";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');document
      document.querySelector("meta[name='theme-color']").setAttribute("content", "#02061866");
    } else {
      document.documentElement.classList.remove('dark');
      document.querySelector("meta[name='theme-color']").setAttribute("content", "#f0f9ff66");
    }
  }, [darkMode]);

  const goTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }

  // sticky header
  useEffect(() => {
    let prevScrollPos = window.pageYOffset; // Store the initial scroll position
    let timeoutID = null;

    window.onscroll = function() {
      let currentScrollPos = window.pageYOffset;
      if (currentScrollPos > 200) {
        if (prevScrollPos > currentScrollPos) {
            // Scrolling up - show header
            clearTimeout(timeoutID);
            timeoutID = null;
            document.getElementById("site-header").style.top = "0"
        } else {
            // Scrolling down - hide header
            if (timeoutID === null) {
              timeoutID = setTimeout(() => {
                document.getElementById("site-header").style.top = "-70px"
                timeoutID = null;
              }, 700);
            }
        }
      }
      prevScrollPos = currentScrollPos;

      // hide or show back to top button 
      if (currentScrollPos >= 600) {
        document.getElementById("back-to-top-button").style.bottom = "20px";
      } else {
        document.getElementById("back-to-top-button").style.bottom = "-70px";
      }
    };
    return () => {window.onscroll = () => {}}
  })
  
  return (
    <>
      <div className="bg-primary-background flex flex-col items-center transition-all mx-auto relative overflow-clip">


        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        <Content/>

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
              style={{cursor: 'pointer'}}
              onClick={goTop}
            >
              <FaArrowUp size={25}/>
            </button>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;