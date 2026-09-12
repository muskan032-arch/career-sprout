import { useMemo, useState } from "react";
import { BriefcaseBusiness, SearchX } from "lucide-react";

import CareerSearch from "../components/careers/CareerSearch";
import CareerFilters from "../components/careers/CareerFilters";
import CareerCard from "../components/careers/CareerCard";

import {
  careers,
  careerCategories,
  careerLevels,
} from "../data/careers";


function Careers() {
  // =========================
  // STATE
  // =========================

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");
  const [selectedLevel, setSelectedLevel] =
    useState("All");


  // =========================
  // FILTER LOGIC
  // =========================

  const filteredCareers = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return careers.filter((career) => {
      const matchesSearch =
        search === "" ||
        career.title.toLowerCase().includes(search) ||
        career.category.toLowerCase().includes(search) ||
        career.description.toLowerCase().includes(search) ||
        career.skills.some((skill) =>
          skill.toLowerCase().includes(search)
        );

      const matchesCategory =
        selectedCategory === "All" ||
        career.category === selectedCategory;

      const matchesLevel =
        selectedLevel === "All" ||
        career.level === selectedLevel;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesLevel
      );
    });
  }, [
    searchTerm,
    selectedCategory,
    selectedLevel,
  ]);


  // =========================
  // CLEAR FILTERS
  // =========================

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedLevel("All");
  };


  // =========================
  // PAGE
  // =========================

  return (
    <main className="min-h-screen bg-slate-50 transition-colors duration-300 dark:bg-slate-950">

      {/* =========================
          HERO
      ========================== */}

      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-20 dark:border-slate-800 dark:bg-slate-950 md:py-24">

        {/* Background Decorations */}
        <div className="absolute -right-32 -top-32 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl dark:bg-indigo-500/10" />

        <div className="absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl dark:bg-violet-500/10" />

        <div className="relative mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">

            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 dark:bg-indigo-500/10">

              <BriefcaseBusiness
                size={16}
                className="text-indigo-600 dark:text-indigo-400"
              />

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
                Explore Career Paths
              </span>

            </div>


            <h1 className="mt-7 text-4xl font-bold tracking-tight text-slate-950 dark:text-white md:text-5xl lg:text-6xl">
              Find the Career That
              <span className="block text-indigo-600 dark:text-indigo-400">
                Fits Your Future.
              </span>
            </h1>


            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400 md:text-lg">
              Explore different career paths, understand the skills
              they require, and discover opportunities that match
              your interests and future goals.
            </p>


            {/* Search */}
            <div className="mx-auto mt-10 max-w-2xl">
              <CareerSearch
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
              />
            </div>

          </div>

        </div>

      </section>


      {/* =========================
          MAIN CONTENT
      ========================== */}

      <section className="py-16 md:py-20">

        <div className="mx-auto max-w-7xl px-6">

          {/* Filters */}
          <CareerFilters
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedLevel={selectedLevel}
            setSelectedLevel={setSelectedLevel}
            careerCategories={careerCategories}
            careerLevels={careerLevels}
            onClearFilters={handleClearFilters}
          />


          {/* Results Header */}
          <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Explore Careers
              </h2>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                {filteredCareers.length}{" "}
                {filteredCareers.length === 1
                  ? "career found"
                  : "careers found"}
              </p>

            </div>


            {(searchTerm ||
              selectedCategory !== "All" ||
              selectedLevel !== "All") && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                Reset all filters
              </button>
            )}

          </div>


          {/* =========================
              CAREER GRID
          ========================== */}

          {filteredCareers.length > 0 ? (

            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

              {filteredCareers.map((career) => (
                <CareerCard
                  key={career.id}
                  career={career}
                />
              ))}

            </div>

          ) : (

            /* =========================
                NO RESULTS
            ========================== */

            <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center dark:border-slate-700 dark:bg-slate-900">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800">

                <SearchX
                  size={28}
                  className="text-slate-400"
                />

              </div>


              <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">
                No careers found
              </h3>


              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
                We couldn't find any career matching your search
                and selected filters. Try changing your filters.
              </p>


              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-7 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Clear All Filters
              </button>

            </div>

          )}

        </div>

      </section>

    </main>
  );
}

export default Careers;