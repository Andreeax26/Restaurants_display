import { FaSearch } from "react-icons/fa";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import type { Restaurant } from "../models/SharedModels";
import { Routes } from "../routes/routes";

type Props = {
  restaurants: Restaurant[];
  maxResults?: number;
  isLoading?: boolean;
  errorMessage?: string | null;
};

const SearchBar = ({
  restaurants,
  maxResults = 6,
  isLoading = false,
  errorMessage = null,
}: Props) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setIsOpen(true);
  };

  const results = useMemo(() => {
    const queryLower = query.trim().toLowerCase();
    if (!queryLower) return [];
    return restaurants
      .filter(({ name }) => name.toLowerCase().includes(queryLower))
      .slice(0, maxResults);
  }, [restaurants, query, maxResults]);

  return (
    <div className="relative w-full">
      <div className="relative z-50">
        <FaSearch
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          size={14}
        />
        <input
          id="search"
          type="search"
          placeholder="Search restaurants..."
          value={query}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
          onChange={handleChange}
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
          focus:ring-black
          focus:border-transparent
        "
        />
      </div>

      {isOpen && query && (
        <div
          className="
          absolute left-0 right-0 top-0
          z-40
          rounded-2xl
          bg-white
          shadow-2xl
          pt-12
          overflow-hidden
        "
        >
          {isLoading ? (
            <div className="px-4 py-3 text-sm text-gray-500">
              Loading restaurants...
            </div>
          ) : errorMessage ? (
            <div className="px-4 py-3 text-sm text-red-600">{errorMessage}</div>
          ) : results.length === 0 ? (
            <div className="px-4 py-3 text-sm text-gray-500">
              No restaurants found
            </div>
          ) : (
            <div className="py-2">
              {results.map((restaurant) => (
                <Link
                  key={restaurant.id}
                  to={Routes.restaurantDetails(String(restaurant.id))}
                  className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50 transition"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    setIsOpen(false);
                    setQuery("");
                  }}
                >
                  <img
                    src={restaurant.imageUrl}
                    alt={restaurant.name}
                    className="h-10 w-10 rounded-md object-cover"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-gray-900">
                      {restaurant.name}
                    </div>
                    <div className="truncate text-xs text-gray-500">
                      {restaurant.cuisine} • {restaurant.location?.neighborhood}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
