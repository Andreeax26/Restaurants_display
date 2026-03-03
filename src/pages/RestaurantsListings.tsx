import "tailwindcss";
import { useEffect, useMemo, useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import type { RestaurantsLayoutContext } from "../components/Layout";
import type { Restaurant } from "../models/SharedModels";
import { RestaurantCard } from "../components/RestaurantCard";
import { getCuisines, HttpError } from "../data/restaurantsService";

const RestaurantsListings = () => {
  const { restaurants } = useOutletContext<RestaurantsLayoutContext>();

  const [cuisines, setCuisines] = useState<string[]>([]);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const [cuisinesLoading, setCuisinesLoading] = useState(true);
  const [cuisinesError, setCuisinesError] = useState<string | null>(null);

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const loadCuisines = async () => {
      try {
        setCuisinesLoading(true);
        setCuisinesError(null);

        const cuisinesFromApi = await getCuisines();
        setCuisines(cuisinesFromApi);
      } catch (error) {
        if (error instanceof HttpError) {
          if (error.status === 0)
            return setCuisinesError("The server cannot be reached.");
          if (error.status === 500)
            return setCuisinesError(
              "A server error occurred. Please try again."
            );
          return setCuisinesError(error.message);
        }
        setCuisinesError("An unexpected error occurred.");
      } finally {
        setCuisinesLoading(false);
      }
    };

    loadCuisines();
  }, []);

  useEffect(() => {
    const handleMouseDown = (event: MouseEvent) => {
      const targetNode = event.target as Node | null;
      if (
        dropdownRef.current &&
        targetNode &&
        !dropdownRef.current.contains(targetNode)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, []);

  const toggleCuisine = (cuisine: string) => {
    setSelectedCuisines((prev) =>
      prev.includes(cuisine)
        ? prev.filter((c) => c !== cuisine)
        : [...prev, cuisine]
    );
  };

  const clearAll = () => setSelectedCuisines([]);

  const buttonLabel =
    selectedCuisines.length === 0
      ? "All"
      : `${selectedCuisines.length} selected`;

  const visibleRestaurants = useMemo(() => {
    if (selectedCuisines.length === 0) return restaurants;
    return restaurants.filter((r: Restaurant) =>
      selectedCuisines.includes(r.cuisine)
    );
  }, [restaurants, selectedCuisines]);

  const filterDisabled = cuisinesLoading || !!cuisinesError;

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
            onClick={() => {
              if (filterDisabled) return;
              setIsOpen((prev) => !prev);
            }}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-60 disabled:hover:bg-white"
            aria-expanded={isOpen}
            aria-haspopup="true"
            disabled={filterDisabled}
            title={
              cuisinesError
                ? cuisinesError
                : cuisinesLoading
                  ? "Loading cuisines..."
                  : undefined
            }
          >
            {cuisinesLoading
              ? "Loading..."
              : cuisinesError
                ? "Unavailable"
                : buttonLabel}
          </button>

          {isOpen && !filterDisabled && (
            <div className="absolute right-0 z-10 mt-2 w-72 rounded-xl border border-slate-200 bg-white shadow-lg">
              <div className="py-2">
                <label className="flex cursor-pointer items-center gap-2 px-4 py-2 hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={selectedCuisines.length === 0}
                    onChange={clearAll}
                  />
                  <span className="text-sm text-slate-700">All</span>
                </label>

                {cuisines.map((cuisine) => (
                  <label
                    key={cuisine}
                    className="flex cursor-pointer items-center gap-2 px-4 py-2 hover:bg-slate-50"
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
