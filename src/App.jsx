import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Content from "./components/Content.jsx";

import { FaArrowCircleUp } from "react-icons/fa";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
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
      <div className="bg-primary-background h-fit">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        <Content darkMode={darkMode} setDarkMode={setDarkMode}/>

        <footer className="fixed right-5 bottom-5 z-50">
          <button 
            className={`
              bg-transparent 
              text-primary-text 
              hover:text-secondary-text 
              active:text-blue-300
              dark:hover:text-blue-300/30 
              dark:active:hover:text-blue-300/20 `}
            style={{cursor: 'pointer'}}
            onClick={goTop}
          >
            <FaArrowCircleUp size={50}/>
          </button>
        </footer>
      </div>
    </>
  );
}

export default App;
