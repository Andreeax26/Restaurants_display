import { HiOutlineMoon } from "react-icons/hi2";
import { useEffect, useState } from "react";
import logo from "/assets/logo.png";
import "../styles/tailwind.css";
import SearchBar from "./SearchBar";
import { getRestaurants } from "../data/restaurantsService";
import type { Restaurant } from "../models/SharedModels";

const Navbar = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getRestaurants();
        setRestaurants(data);
      } catch {
        setRestaurants([]);
      }
    };

    load();
  }, []);

  return (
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
                  whitespace-nowrap
                "
                aria-label="Browse Restaurants Button"
              >
                Browse
              </button>
            </div>
          </div>

          {/* SEARCH */}
          <div
            className="
              mt-3
              relative
              w-full
              md:mt-0
              lg:absolute lg:left-1/2 lg:top-1/2
              lg:-translate-x-1/2 lg:-translate-y-1/2
              lg:w-1/2
            "
          >
            <SearchBar restaurants={restaurants} />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
