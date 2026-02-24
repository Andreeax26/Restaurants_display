import { FaSearch } from "react-icons/fa";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import type { Restaurant } from "../models/SharedModels";
import { Routes } from "../routes/routes";

type Props = {
  restaurants: Restaurant[];
  maxResults?: number;
};

const SearchBar = ({ restaurants, maxResults = 6 }: Props) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return restaurants
      .filter((r) => r.name.toLowerCase().includes(q))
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
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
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
          {results.length === 0 ? (
            <div className="px-4 py-3 text-sm text-gray-500">No results</div>
          ) : (
            <div className="py-2">
              {results.map((r) => (
                <Link
                  key={r.id}
                  to={Routes.restaurantDetails(String(r.id))}
                  className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50 transition"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    setIsOpen(false);
                    setQuery("");
                  }}
                >
                  <img
                    src={r.imageUrl}
                    alt={r.name}
                    className="h-10 w-10 rounded-md object-cover"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-gray-900">
                      {r.name}
                    </div>
                    <div className="truncate text-xs text-gray-500">
                      {r.cuisine} • {r.location?.neighborhood}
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
