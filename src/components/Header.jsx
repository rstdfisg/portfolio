import { LuMoon, LuSun } from "react-icons/lu";

function Header({ theme, setTheme }) {
  return (
    <header
      className={`
      ${theme ? "dark" : ""}
      sticky top-0 z-50 
      dark:bg-blue-50
      bg-blue-50
      `}
    >
      <div
        className={`
            ${theme ? "dark" : ""}
            flex items-center justify-between p-2
            shadow-lg
            rounded-full
            shadow-blue-300/30
            dark:shadow-blue-950/30
            bg-blue-100 
            dark:bg-blue-950`}
      >
        <div>
          <a href="#">
            <img
              src="/fish.svg"
              alt="fish logo"
              className="w-24 h-16 object-cover"
            />
          </a>
        </div>

        <div className="flex space-x-8 p-2">
          <a
            href="#"
            className={`
                ${theme ? "dark" : ""}
                font-mono font-bold text-xl
                text-blue-900 
                hover:text-blue-300
                dark:text-blue-200 
                dark:hover:text-blue-900`}
          >
            ABOUT
          </a>
          <a
            href="#"
            className={`
                ${theme ? "dark" : ""}
                font-mono font-bold text-xl
                text-blue-900 
                hover:text-blue-300
                dark:text-blue-200 
                dark:hover:text-blue-900`}
          >
            PROJECT
          </a>
        </div>

        <div className="flex">
          <div className="bg-transparent p-2 rounded-xl">
            <button
              onClick={() => {
                setTheme("");
              }}
              className={`
                ${theme ? "dark" : ""} 
                bg-transparent p-3 rounded-lg 
                hover:bg-blue-200 
                text-blue-950 
                dark:text-blue-200 
                dark:hover:bg-blue-200/10`}
            >
              <LuSun size={30} />
            </button>
            <button
              onClick={() => {
                setTheme("dark");
              }}
              className={`
                ${theme ? "dark" : ""} 
                bg-transparent p-3 rounded-lg 
                hover:bg-blue-200 
                text-blue-950 
                dark:text-blue-200 
                dark:hover:bg-blue-300/10`}
            >
              <LuMoon size={30} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
