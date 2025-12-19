import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Content from "./components/Content.jsx";

import { FaArrowUp } from "react-icons/fa6";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {

    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.setProperty(
      '--scrollbar-track',
      'oklch(0.129 0.042 264.695)'
    );
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.setProperty(
      '--scrollbar-track',
      'oklch(0.977 0.013 236.62)'
    );
    }
  }, [darkMode]);
  
  const goTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }

  return (
    <>
      <div className="bg-primary-background justify-center">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        <Content darkMode={darkMode} setDarkMode={setDarkMode}/>

        <footer className="fixed right-5 bottom-5 z-50">
          <></>
          <button 
            className={`
              rounded-full
              p-3
              bg-white/10 
              border-2 border-white/10 
              backdrop-saturate-120 backdrop-blur-sm
              shadow-xl shadow-blue-300/20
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
        </footer>
      </div>
    </>
  );
}

export default App;
