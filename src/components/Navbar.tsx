import "tailwindcss";
import { FaSearch } from "react-icons/fa";
import { HiOutlineMoon } from "react-icons/hi2";
import logo from "../assets/logo.png";
import "../styles/tailwind.css";

const Navbar = () => (
  <nav className="w-full bg-nav-background shadow-sm">
    <div className="mx-auto max-w-7xl px-4 py-3">
      <div className="relative">
        {/* TOP ROW: left brand + right actions */}
        <div className="flex items-center justify-between gap-3">
          {/* Left */}
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={logo}
              alt="FlavorFeed logo"
              className="h-10 w-auto shrink-0"
              aria-label="Restaurant Logo"
            />
            <div className="text-lg font-bold text-black font-poppins">
              FlavorFeed
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3 shrink-0">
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
                bg-btn-browse
                px-4 md:px-5
                py-2
                text-sm font-medium
                text-black
                hover:bg-btn-browse-hover
                whitespace-nowrap"
              aria-label="Browse Restaurants Button"
            >
              Browse
            </button>
          </div>
        </div>

        {/* SEARCH (mobile) */}
        <div className="mt-3 md:mt-0 md:h-0">
          <div className="relative w-full md:hidden">
            <FaSearch
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={14}
            />
            <input
              id="search-restaurants"
              type="search"
              placeholder="Search restaurants..."
              className="
                w-full
                rounded-md
                border border-gray-300
                bg-white
                pl-9
                py-2
                text-sm
                placeholder-gray-400
                focus:outline-none
                focus:ring-2
                focus:ring-orange-400
                focus:border-transparent
              "
            />
          </div>
        </div>

        {/* SEARCH (md+):on iPad */}
        <div className="hidden md:block md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
          <div className="relative w-[min(58vw,360px)] lg:w-[520px] xl:w-[640px]">
            <FaSearch
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={14}
            />
            <input
              id="search-restaurants-desktop"
              type="search"
              placeholder="Search restaurants..."
              className="
                w-full
                rounded-md
                border border-gray-300
                bg-white
                pl-9
                py-2
                text-sm
                placeholder-gray-400
                focus:outline-none
                focus:ring-2
                focus:ring-orange-400
                focus:border-transparent
              "
            />
          </div>
        </div>
      </div>
    </div>
  </nav>
);

export default Navbar;
