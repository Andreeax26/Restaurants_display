import "tailwindcss";
import { FaSearch } from "react-icons/fa";
import { HiOutlineMoon } from "react-icons/hi2";

import logo from "../assets/logo.png";
const Navbar = () => (
  <>
    <header className="w-full bg-[#FAF8F4] shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-start px-4 py-3">
        {/*Left section*/}
        <img
          src={logo}
          alt="FlavorFeed logo"
          className="h-10 w-auto justify-start"
        />
        <div className="text-lg font-bold text-black font-poppins ">
          FlavorFeed
        </div>

        {/*Center section*/}
        <div className="flex-1 px-6">
          <div className="relative w-full max-w-md mx-auto">
            <FaSearch
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={14}
            />
            <input
              type="search"
              placeholder="Search restaurants..."
              className={`
                        w-full
                        rounded-md
                        border
                        border-gray-300
                        bg-white
                        pl-9         
                        py-1.5
                        text-sm
                        placeholder-gray-400
                        focus:outline-none
                        focus:ring-2
                        focus:ring-orange-400
                        focus:border-transparent
                        `}
            />
          </div>
        </div>

        {/*Right section*/}
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="p-2 text-gray-700 hover:text-black"
            aria-label="Toggle Dark Mode"
          >
            <HiOutlineMoon size={20} />
          </button>

          <button
            type="button"
            className="
              rounded-md
              bg-[#E8E1D8]
              px-5 py-2
              text-sm font-medium
              text-black
              hover:bg-[#E0D8CC]
            "
          >
            Browse
          </button>
        </div>
      </div>
    </header>
  </>
);

export default Navbar;
