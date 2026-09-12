import { Search, X } from "lucide-react";

function CareerSearch({ searchTerm, setSearchTerm }) {
  const handleClearSearch = () => {
    setSearchTerm("");
  };

  return (
    <div className="relative w-full">
      {/* Search Icon */}
      <Search
        size={21}
        className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
      />

      {/* Search Input */}
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search careers, skills, or interests..."
        className="
          w-full rounded-2xl
          border border-slate-200
          bg-white
          py-4 pl-14 pr-12
          text-sm text-slate-900
          outline-none
          transition-all duration-200
          placeholder:text-slate-400
          focus:border-indigo-500
          focus:ring-4 focus:ring-indigo-500/10
          dark:border-slate-700
          dark:bg-slate-900
          dark:text-white
          dark:placeholder:text-slate-500
          dark:focus:border-indigo-400
          dark:focus:ring-indigo-400/10
        "
      />

      {/* Clear Search Button */}
      {searchTerm && (
        <button
          type="button"
          onClick={handleClearSearch}
          aria-label="Clear search"
          className="
            absolute right-4 top-1/2
            flex h-8 w-8
            -translate-y-1/2
            items-center justify-center
            rounded-lg
            text-slate-400
            transition
            hover:bg-slate-100
            hover:text-slate-700
            dark:hover:bg-slate-800
            dark:hover:text-white
          "
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}

export default CareerSearch;