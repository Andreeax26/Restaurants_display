import { FaSearch } from "react-icons/fa";

const SearchBar = () => {
  return (
    <div className="relative w-full">
      <FaSearch
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        size={14}
      />
      <input
        id="search"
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
              focus:ring-black
              focus:border-transparent
            "
      />
    </div>
  );
};

export default SearchBar;
