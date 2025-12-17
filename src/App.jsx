import { useState } from "react";
import Header from "./components/Header.jsx";
import Content from "./components/Content.jsx";

function App() {
  const [theme, setTheme] = useState("");

  return (
    <>
      <Header theme={theme} setTheme={setTheme} />
      <Content />
      <footer>footer</footer>
    </>
  );
}

export default App;
