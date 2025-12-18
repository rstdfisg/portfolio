import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Content from "./components/Content.jsx";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);
  
  return (
    <>
      <div className="bg-primary-background">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        <Content darkMode={darkMode} setDarkMode={setDarkMode}/>
        {/* <footer>footer</footer> */}
      </div>
    </>
  );
}

export default App;
