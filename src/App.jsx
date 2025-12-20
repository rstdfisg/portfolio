import { useEffect, useState } from "react";
import Header from "./components/Myheader.jsx";
import Content from "./components/Content.jsx";

import { FaArrowUp } from "react-icons/fa6";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    // layout border for debug
    //  if (darkMode) {
    //   const allElements = document.querySelectorAll('*');
    //   allElements.forEach(element => {
    //       element.style.border = '1px dashed white';
    //   });
    // } else {
    //   const allElements = document.querySelectorAll('*');
    //   allElements.forEach(element => {
    //       element.style.border = '1px dashed black';
    //   });
    // }

  }, [darkMode]);

  const goTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }

  // sticky header
  // useEffect(() => {
  //   let prevScrollPos = window.pageYOffset; // Store the initial scroll position
  //   window.onscroll = function() {
  //     let currentScrollPos = window.pageYOffset;
  //     if (prevScrollPos > currentScrollPos) {
  //         // Scrolling up - show header
  //         document.getElementById("site-header").style.top = "0"
  //     } else {
  //         // Scrolling down - hide header (once past the header's height)
  //         document.getElementById("site-header").style.top = "-70px"
  //     }
  //     prevScrollPos = currentScrollPos;
  //   };
  //   return () => {window.onscroll = () => {}}
  // })
  
  
  // hide or show back to top button 
  useEffect(() => {
    window.onscroll = () => {
      let currentScrollPos = window.pageYOffset;
      let button = document.getElementById("back-to-top-button");
      if (currentScrollPos >= 600) {
        button.style.bottom = "20px";
      } else {
        button.style.bottom = "-70px";
      }
    }})

  return (
    <>
      <div className="bg-primary-background max-w-7xl flex flex-col transition-all mx-auto p-2">
        
        <Header darkMode={darkMode} setDarkMode={setDarkMode}/>
        <Content darkMode={darkMode} setDarkMode={setDarkMode}/>
        
        <footer className="w-full primary-background"> 123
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
              <FaArrowUp size={40}/>
            </button>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;