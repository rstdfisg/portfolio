import { LuMoon, LuSun } from "react-icons/lu";

function Header({ darkMode, setDarkMode }) {

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  return (
    <header
      className={`
      fixed top-0 z-50
      bg-transparent
      justify-self-center
      `}
    >
      <div
        className={`
            flex flex-row items-center justify-around p-2 h-16 min-w-3xl
            shadow-xl ring-1 ring-black/5
            rounded-full backdrop-blur-xs
            shadow-blue-300/20
            dark:shadow-blue-800/10
            bg-transparent
            bg-white/5`}
      > 
          {/* fish logo */}
          <div className="w-16 h-16 fish-move">
            <a href="#">
              <img
                src="/fish.svg"
                alt="fish logo"
                className="w-16 h-16 object-cover"
              />
            </a>
          </div>
        
        <div className="flex space-x-8 p-2">
          <a
            href="#"
            className={`
                font-mono font-bold text-xl
                text-primary-text
                hover:text-primary-text/50
                `}
          >
            ABOUT
          </a>
          <a
            href="#section2"
            className={`
                font-mono font-bold text-xl
                text-primary-text
                hover:text-primary-text/50`}
          >
            PROJECT
          </a>
        </div>
        
        {/* light dark mode icon */}
        <div className="flex">
          <div className="bg-transparent p-2 rounded-full">
            <button
              onClick={toggleDarkMode}
              style={{cursor: 'pointer'}}
              className={`
                bg-transparent p-2 rounded-full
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
