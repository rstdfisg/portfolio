import { LuMoon, LuSun } from "react-icons/lu";

function Header({ darkMode, setDarkMode }) {

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const sectionNames = ["About", "Project"];

  return (
    <header
      className={`
      fixed top-0 z-50 left-1/2 -translate-x-1/2
      bg-transparent w-full
      max-w-7xl min-w-2xl
      transition-all
      `}
      id="site-header"
    >
      <div
        className={`
            flex flex-row items-center justify-around p-2 h-16
            shadow-xl shadow-blue-300/20 ring-1 ring-black/5
            rounded-full backdrop-blur-sm
            backdrop-saturate-120
            border-2 border-white/10 
            dark:shadow-blue-800/10
            bg-white/5`}
      > 
          {/* fish logo */}
          <div className="w-16 h-16 fish-move m-min-24">
            <a href="#" className="w-full h-full">
              <img
                src="/fish.svg"
                alt="fish logo"
                className="w-16 h-16 object-cover m-min-16"
              />
            </a>
          </div>
        
        <div className="flex space-x-8 p-2">
          {sectionNames.map((items, index) => {
              return (<a
                key={`${items}${index}`}
                href={items == "About" ? '#' : `#${items}`}
                className={`
                    font-mono font-bold text-base
                    text-primary-text
                    hover:text-primary-text/50
                    transition-colors
                    `}
                >{items}</a>)})}
        </div>
        
        {/* light dark mode icon */}
        <div className="flex">
          <div className="bg-transparent p-2 rounded-full">
            <button
              onClick={toggleDarkMode}
              style={{cursor: 'pointer'}}
              className={`
                bg-transparent p-2 rounded-full transition-all
                text-primary-text
                hover:bg-blue-200 
                dark:hover:bg-blue-300/30`}
            >
              {darkMode ? <LuSun size={30} /> : <LuMoon size={30} />}
            </button>
          </div>
        </div>
        
      </div>
    </header>
  );
}

export default Header;
