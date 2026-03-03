import { FaSearch } from "react-icons/fa";
import { useMemo, useRef, useState, useId } from "react";
import { Link } from "react-router-dom";
import type { Restaurant } from "../models/SharedModels";
import { Routes } from "../routes/routes";

type Props = {
  restaurants: Restaurant[];
  maxResults?: number;
  disabled?: boolean;
};

const SearchBar = ({
  restaurants,
  maxResults = 6,
  disabled = false,
}: Props) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const inputId = useId();
  const resultsId = useId();

  const rootRef = useRef<HTMLDivElement | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;

    const value = e.target.value;
    setQuery(value);

    if (!value.trim()) {
      setIsOpen(false);
      return;
    }

    setIsOpen(true);
  };

  const handleResultClick = () => {
    setIsOpen(false);
    setQuery("");
  };

  const handleBlurCapture = (e: React.FocusEvent<HTMLDivElement>) => {
    const next = e.relatedTarget as Node | null;
    if (rootRef.current && next && rootRef.current.contains(next)) {
      return;
    }
    setIsOpen(false);
  };

  const results = useMemo(() => {
    const queryLower = query.trim().toLowerCase();
    if (!queryLower) return [];
    return restaurants
      .filter(({ name }) => name.toLowerCase().includes(queryLower))
      .slice(0, maxResults);
  }, [restaurants, query, maxResults]);

  const showDropdown = !disabled && isOpen && query.trim().length > 0;

  return (
    <div
      ref={rootRef}
      className="relative w-full"
      onBlurCapture={handleBlurCapture}
    >
      <label htmlFor={inputId} className="sr-only">
        Search restaurants
      </label>

      <div className="relative z-50">
        <FaSearch
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          size={14}
        />

        <input
          id={inputId}
          type="search"
          placeholder={
            disabled ? "Search unavailable" : "Search restaurants..."
          }
          value={query}
          disabled={disabled}
          onFocus={() => {
            if (!disabled && query.trim()) setIsOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") setIsOpen(false);
          }}
          onChange={handleChange}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={showDropdown}
          aria-controls={showDropdown ? resultsId : undefined}
          aria-disabled={disabled}
          className="
            w-full rounded-md border border-gray-300 bg-white pl-9 py-2 text-sm
            placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black
            focus:border-transparent disabled:opacity-60
          "
        />
      </div>

      {showDropdown && (
        <div
          id={resultsId}
          role="listbox"
          className="
            absolute left-0 right-0 top-0 z-40 rounded-2xl bg-white shadow-2xl
            pt-12 overflow-hidden
          "
        >
          {results.length === 0 ? (
            <div className="px-4 py-3 text-sm text-gray-500" role="status">
              No restaurants found
            </div>
          ) : (
            <div className="py-2">
              {results.map(({ id, name, imageUrl, cuisine, location }) => (
                <Link
                  key={id}
                  to={Routes.restaurantDetails(String(id))}
                  role="option"
                  className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50 transition focus:outline-none focus:ring-2 focus:ring-black"
                  onClick={handleResultClick}
                >
                  <img
                    src={imageUrl}
                    alt={name}
                    className="h-10 w-10 rounded-md object-cover"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-gray-900">
                      {name}
                    </div>
                    <div className="truncate text-xs text-gray-500">
                      {cuisine} • {location?.neighborhood}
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
