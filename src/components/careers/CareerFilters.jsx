import { RotateCcw } from "lucide-react";

function CareerFilters({
  selectedCategory,
  setSelectedCategory,
  selectedLevel,
  setSelectedLevel,
  careerCategories,
  careerLevels,
  onClearFilters,
}) {
  const hasActiveFilters =
    selectedCategory !== "All" || selectedLevel !== "All";

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Filter Careers
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Find career paths that match your interests.
          </p>
        </div>

        {/* Clear Button */}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="
              inline-flex items-center gap-2
              rounded-xl px-4 py-2
              text-sm font-semibold
              text-indigo-600
              transition
              hover:bg-indigo-50
              dark:text-indigo-400
              dark:hover:bg-indigo-500/10
            "
          >
            <RotateCcw size={16} />
            Clear Filters
          </button>
        )}

      </div>


      {/* Category Filters */}
      <div className="mt-7">

        <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">
          Career Category
        </h3>

        <div className="mt-4 flex flex-wrap gap-3">

          {careerCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`
                rounded-xl px-4 py-2.5
                text-sm font-medium
                transition-all duration-200
                ${
                  selectedCategory === category
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                    : `
                      bg-slate-100 text-slate-600
                      hover:bg-slate-200
                      dark:bg-slate-800
                      dark:text-slate-300
                      dark:hover:bg-slate-700
                    `
                }
              `}
            >
              {category}
            </button>
          ))}

        </div>

      </div>


      {/* Level Filters */}
      <div className="mt-7">

        <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">
          Experience Level
        </h3>

        <div className="mt-4 flex flex-wrap gap-3">

          {careerLevels.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setSelectedLevel(level)}
              className={`
                rounded-xl px-4 py-2.5
                text-sm font-medium
                transition-all duration-200
                ${
                  selectedLevel === level
                    ? "bg-slate-900 text-white shadow-md dark:bg-white dark:text-slate-900"
                    : `
                      border border-slate-200
                      bg-white text-slate-600
                      hover:border-indigo-200
                      hover:bg-indigo-50
                      dark:border-slate-700
                      dark:bg-slate-900
                      dark:text-slate-300
                      dark:hover:border-indigo-500/40
                      dark:hover:bg-indigo-500/10
                    `
                }
              `}
            >
              {level}
            </button>
          ))}

        </div>

      </div>

    </div>
  );
}

export default CareerFilters;