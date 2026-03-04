import "tailwindcss";
import { useEffect, useMemo, useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import type { RestaurantsLayoutContext } from "../components/Layout";
import { RestaurantCard } from "../components/RestaurantCard/RestaurantCard";
import { getCuisines } from "../data/restaurantsService";

const CUISINES_ERROR_MESSAGE =
  "We’re having trouble loading cuisines right now. Please try again in a moment.";

const RestaurantsListings = () => {
  const { restaurants } = useOutletContext<RestaurantsLayoutContext>();

  const [cuisines, setCuisines] = useState<string[]>([]);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const [cuisinesLoading, setCuisinesLoading] = useState(true);
  const [cuisinesError, setCuisinesError] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const loadCuisines = async () => {
      try {
        setCuisinesLoading(true);
        setCuisinesError(false);

        const cuisinesFromApi = await getCuisines();
        setCuisines(cuisinesFromApi);
      } catch {
        setCuisinesError(true);
      } finally {
        setCuisinesLoading(false);
      }
    };

    loadCuisines();
  }, []);

  useEffect(() => {
    const handleMouseDown = (event: MouseEvent) => {
      const clickedNode = event.target as Node;

      if (dropdownRef.current && !dropdownRef.current.contains(clickedNode)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, []);

  const toggleCuisine = (cuisine: string) => {
    setSelectedCuisines((previousSelectedCuisines) =>
      previousSelectedCuisines.includes(cuisine)
        ? previousSelectedCuisines.filter(
            (selectedCuisine) => selectedCuisine !== cuisine
          )
        : [...previousSelectedCuisines, cuisine]
    );
  };

  const buttonLabel =
    selectedCuisines.length === 0
      ? "Cuisine"
      : `${selectedCuisines.length} selected`;

  const visibleRestaurants = useMemo(() => {
    if (selectedCuisines.length === 0) return restaurants;

    return restaurants.filter((restaurant) =>
      selectedCuisines.includes(restaurant.cuisine)
    );
  }, [restaurants, selectedCuisines]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-semibold text-slate-900 text-center">
        Discover Amazing Restaurants
      </h1>

      <p className="mt-2 text-slate-600 text-center">
        Read honest and share your dining experience with our community
      </p>

      <div className="mt-6 flex items-center justify-end gap-3">
        <span className="text-sm text-slate-500">Filter</span>

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsOpen((previousIsOpen) => !previousIsOpen)}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm hover:bg-slate-50"
            aria-expanded={isOpen}
          >
            {buttonLabel}
          </button>

          {isOpen && (
            <div className="absolute right-0 z-10 mt-2 w-72 rounded-xl border border-slate-200 bg-white shadow-lg p-4">
              {cuisinesLoading ? (
                <div className="text-sm text-slate-500">
                  Loading cuisines...
                </div>
              ) : cuisinesError ? (
                <div className="text-sm text-red-600">
                  {CUISINES_ERROR_MESSAGE}
                </div>
              ) : (
                <div className="py-2">
                  <label className="flex items-center gap-2 px-4 py-2 hover:bg-slate-50">
                    <input
                      type="checkbox"
                      checked={selectedCuisines.length === 0}
                      onChange={() => setSelectedCuisines([])}
                    />
                    <span className="text-sm text-slate-700">All</span>
                  </label>

                  {cuisines.map((cuisine) => (
                    <label
                      key={cuisine}
                      className="flex items-center gap-2 px-4 py-2 hover:bg-slate-50"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCuisines.includes(cuisine)}
                        onChange={() => toggleCuisine(cuisine)}
                      />
                      <span className="text-sm text-slate-700">{cuisine}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleRestaurants.length === 0 ? (
          <div className="col-span-full text-center text-slate-600">
            No restaurants match these cuisines.
          </div>
        ) : (
          visibleRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))
        )}
      </div>
    </div>
  );
};

export default RestaurantsListings;
