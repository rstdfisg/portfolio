import { LuMoon, LuSun } from "react-icons/lu";

function Header() {
    return (
        <nav classname="bg-red-600">
            123
            <div classname="flex items-center font-medium justify-around">
                <div>
                    <img src="./fish.svg" alt="logo"/>
                </div>
                <h1>someword</h1>
                {/* <a href="/" target="_blank">
                    <img src="/fish.svg"  className="logo" alt="fish logo" />
                </a> */}

                {/* <div className="bg-zinc-100 p-2 rounded-xl text-black">
                    <button className="bg-transparent p-3 hover:bu-zinc-20 rounded-lg">
                        <LuSun/>
                    </button>
                </div>
                <div className="bg-zinc-100 p-2 rounded-xl text-black">
                    <button className="bg-transparent p-3">
                        <LuMoon/>
                    </button>
                </div> */}
            </div>
        </nav>
    );
}

export default Header