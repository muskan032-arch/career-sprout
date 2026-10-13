
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  RotateCcw,
  X,
  ArrowRight,
  ArrowUpRight,
  Sprout,
  Code2,
  HeartPulse,
  BriefcaseBusiness,
  Palette,
  GraduationCap,
  FlaskConical,
  Wrench,
  Scale,
  Plane,
  BookOpen,
  Compass,
  Clock3,
  Sparkles,
  Laptop,
} from "lucide-react";

import { careers, careerCategories, careerLevels } from "../data/careers";
import CareerCard from "../components/careers/CareerCard";

const categoryDetails = [
  { label: "Technology & IT", icon: Code2 },
  { label: "Healthcare & Life Sciences", icon: HeartPulse },
  { label: "Business & Management", icon: BriefcaseBusiness },
  { label: "Arts, Design & Media", icon: Palette },
  { label: "Education & Research", icon: GraduationCap },
  { label: "Engineering & Infrastructure", icon: Wrench },
  { label: "Law & Public Service", icon: Scale },
  { label: "Hospitality & Travel", icon: Plane },
  { label: "Data & Analytics", icon: FlaskConical },
  { label: "AI & Machine Learning", icon: Sparkles },
];

const durations = [
  "All Durations",
  "Under 6 months",
  "6–12 months",
  "12+ months",
  "Qualification-dependent",
  "Varies",
];


function matchesDuration(duration, selectedDuration) {
  if (selectedDuration === "All Durations") return true;

  const value = duration
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

  if (selectedDuration === "Qualification-dependent") {
    return /qualification-dependent|degree-dependent|course-dependent|registration-dependent/.test(
      value
    );
  }

  if (selectedDuration === "Varies") {
    return /varies|experience-dependent|exam preparation/.test(value);
  }

  // Match durations such as "3–6 months", "8-14 months",
  // "12–24 months", and "6 months".
  const range = value.match(
    /(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)\s*months?/
  );

  const single = value.match(
    /(\d+(?:\.\d+)?)\s*months?/
  );

  let minMonths;
  let maxMonths;

  if (range) {
    minMonths = Number(range[1]);
    maxMonths = Number(range[2]);
  } else if (single) {
    minMonths = Number(single[1]);
    maxMonths = minMonths;
  } else if (/several years/.test(value)) {
    minMonths = 36;
    maxMonths = Infinity;
  } else {
    // Unknown or non-numeric durations shouldn't be
    // incorrectly assigned to a numeric duration filter.
    return false;
  }

  if (selectedDuration === "Under 6 months") {
    return maxMonths < 6;
  }

  if (selectedDuration === "6–12 months") {
    return minMonths <= 12 && maxMonths >= 6;
  }

  if (selectedDuration === "12+ months") {
    return maxMonths >= 12;
  }

  return true;
}


function Careers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [selectedDuration, setSelectedDuration] =
    useState("All Durations");

  const filteredCareers = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return careers.filter((career) => {
      const searchableText = [
        career.title,
        career.category,
        career.description,
        ...(career.skills || []),
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !search || searchableText.includes(search);

      const matchesCategory =
        selectedCategory === "All" ||
        career.category === selectedCategory;

      const matchesLevel =
        selectedLevel === "All" ||
        career.level === selectedLevel;

      const matchesSelectedDuration = matchesDuration(
        career.duration || "",
        selectedDuration
      );

      return (
        matchesSearch &&
        matchesCategory &&
        matchesLevel &&
        matchesSelectedDuration
      );
    });
  }, [searchTerm, selectedCategory, selectedLevel, selectedDuration]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedLevel("All");
    setSelectedDuration("All Durations");
  };

  const hasActiveFilters =
    searchTerm.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedLevel !== "All" ||
    selectedDuration !== "All Durations";

  const selectCategory = (category) => {
    setSelectedCategory(category);
    document.getElementById("career-results")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="min-h-screen bg-[#FAFAF5] text-[#192B3F]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#E1EBE4] bg-gradient-to-br from-[#FAFAF5] via-white to-[#EAF5EE]">
        <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#DDEFE4]/70 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-[#E7F2E9] blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 md:grid-cols-2 md:gap-12 md:py-16 lg:px-10 lg:py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#DDEFE4] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#27845A]">
              <Sprout size={15} />
              Explore career paths
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[#192B3F] sm:text-5xl lg:text-6xl">
              Find the Career That Fits{" "}
              <span className="text-[#27845A]">Your Future.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#64788A] sm:text-lg">
              Explore career paths across different fields, understand
              the skills they require, and discover opportunities that
              match your interests and goals.
            </p>

      

      
              
{/* CAREER DISCOVERY QUIZ */}
<div className="mt-7 max-w-xl rounded-2xl border border-[#D8EADF] bg-white/90 p-5 shadow-[0_10px_30px_rgba(25,43,63,0.07)] sm:mt-8 sm:p-6">
  <div className="flex items-start gap-4">
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DDEFE4] text-[#27845A]">
      <Compass size={25} />
    </div>

    <div className="min-w-0 flex-1">
      <span className="text-xs font-bold uppercase tracking-wider text-[#27845A]">
        Find your direction
      </span>

      <h2 className="mt-1.5 text-xl font-extrabold leading-snug text-[#192B3F] sm:text-2xl">
        Take Our Career Discovery Quiz
      </h2>

      <p className="mt-2 text-sm leading-6 text-[#64788A]">
        Discover career paths that fit your interests, skills, education,
        and future goals.
      </p>

      <Link
        to="/career-quiz"
        className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-[#27845A] px-5 py-3 text-sm font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#206C49] focus:outline-none focus:ring-4 focus:ring-[#27845A]/20"
      >
        Discover My Career
        <ArrowUpRight size={17} />
      </Link>
    </div>
  </div>
</div>


          </div>

          {/* Decorative hero illustration built with React and CSS */}
          <div className="relative mx-auto flex min-h-[320px] w-full max-w-lg items-center justify-center sm:min-h-[370px]">
            <div className="absolute inset-x-5 bottom-3 top-4 rounded-[48%] bg-[#E5F3E9]" />
            <div className="absolute right-9 top-9 h-12 w-12 rounded-full bg-white/80" />
            <div className="absolute left-9 top-16 h-8 w-20 rounded-full bg-white/80" />

            <div className="absolute bottom-5 left-6 text-[#27845A]/50">
              <Sprout size={72} strokeWidth={1.3} />
            </div>
            <div className="absolute bottom-5 right-5 rotate-12 text-[#27845A]/60">
              <Sprout size={88} strokeWidth={1.3} />
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <div className="mb-3 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-[#F2C6A6] shadow-md">
                <div className="relative flex h-full w-full items-center justify-center rounded-full">
                  <div className="absolute -top-2 h-12 w-24 rounded-t-full rounded-b-[45%] bg-[#192B3F]" />
                  <div className="relative mt-5 flex h-10 w-12 items-center justify-center rounded-b-[45%] bg-[#F2C6A6]">
                    <span className="text-[#192B3F]">•</span>
                    <span className="ml-2 text-[#192B3F]">•</span>
                  </div>
                </div>
              </div>

              <div className="relative flex h-36 w-44 items-center justify-center rounded-t-[70px] rounded-b-2xl bg-[#27845A] shadow-lg">
                <div className="absolute -left-4 top-6 h-20 w-8 rounded-full bg-[#1E6D4A]" />
                <div className="absolute -right-4 top-6 h-20 w-8 rounded-full bg-[#1E6D4A]" />
                <div className="relative flex h-24 w-20 rotate-[-8deg] items-center justify-center rounded-md border-4 border-white bg-[#F8FAF6] shadow-md">
                  <BookOpen size={35} className="text-[#27845A]" />
                </div>
              </div>
            </div>

            <div className="absolute right-0 top-14 z-20 space-y-2 sm:right-1">
              {[
                "Technology",
                "Healthcare",
                "Business",
                "Arts & Design",
                "And more...",
              ].map((label, index) => (
                <div
                  key={label}
                  className={`flex items-center rounded-l-xl rounded-r-md border px-3 py-2 text-xs font-bold shadow-sm sm:text-sm ${
                    index === 0
                      ? "border-[#27845A] bg-[#27845A] text-white"
                      : "border-[#C6E2D0] bg-white/95 text-[#27845A]"
                  }`}
                >
                  {label}
                </div>
              ))}
            </div>

            <div className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white bg-white/90 px-4 py-2 text-center text-xs font-semibold text-[#27845A] shadow-md">
              Different fields. Same dream. 🌱
            </div>
          </div>
        </div>
      </section>




     

      {/* CATEGORY SHORTCUTS */}
      <section className="border-b border-[#DCEBE1] bg-[#EAF5EE]">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-2.5 px-5 py-5 sm:px-8 lg:justify-between lg:px-10">
          <button
            type="button"
            onClick={() => selectCategory("All")}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold transition ${
              selectedCategory === "All"
                ? "border-[#27845A] bg-[#27845A] text-white shadow-sm"
                : "border-white bg-white text-[#526D80] hover:border-[#A9D4B8] hover:text-[#27845A]"
            }`}
          >
            <Compass size={17} />
            All Fields
          </button>

          {categoryDetails.map(({ label, icon: Icon }) => (
            <button
              type="button"
              key={label}
              onClick={() => selectCategory(label)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-medium transition ${
                selectedCategory === label
                  ? "border-[#27845A] bg-[#27845A] text-white shadow-sm"
                  : "border-white bg-white text-[#526D80] hover:border-[#A9D4B8] hover:text-[#27845A]"
              }`}
            >
              <Icon size={17} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </section>
       

       
      {/* CAREER RESULTS */}
      <section
        id="career-results"
        className="scroll-mt-8 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#27845A]">
                <Sprout size={17} />
                Your next chapter starts here
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-[#192B3F] sm:text-4xl">
                Explore Careers
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#718397] sm:text-base">
                Discover opportunities across different industries and interests.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm">
              <span className="rounded-full border border-[#DCE9E0] bg-white px-4 py-2 font-semibold text-[#192B3F]">
                {filteredCareers.length}{" "}
                {filteredCareers.length === 1 ? "career" : "careers"} found
              </span>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-2 font-semibold text-[#27845A] transition hover:text-[#192B3F]"
                >
                  <RotateCcw size={15} />
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Search and filters */}
          <div className="mt-7 grid gap-3 rounded-2xl border border-[#DFEAE2] bg-white p-4 shadow-sm md:grid-cols-2 xl:grid-cols-[1.5fr_1fr_1fr_1fr_auto] xl:items-end">
            <div>
              <label
                htmlFor="career-search"
                className="mb-2 block text-xs font-semibold text-[#64788A]"
              >
                Search
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-[#DFE7E1] bg-[#FCFDFB] px-3 focus-within:border-[#27845A]">
                <Search size={17} className="shrink-0 text-[#27845A]" />
                <input
                  id="career-search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Career or skill..."
                  className="w-full min-w-0 bg-transparent py-3 text-sm text-[#192B3F] outline-none placeholder:text-[#91A0AD]"
                />
                {searchTerm && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchTerm("")}
                    className="text-[#718397] hover:text-[#27845A]"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="career-category"
                className="mb-2 block text-xs font-semibold text-[#64788A]"
              >
                Field
              </label>
              <select
                id="career-category"
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
                className="w-full rounded-xl border border-[#DFE7E1] bg-[#FCFDFB] px-3 py-3 text-sm text-[#192B3F] outline-none transition focus:border-[#27845A]"
              >
                {careerCategories.map((category) => (
                  <option key={category} value={category}>
                    {category === "All" ? "All Fields" : category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="career-level"
                className="mb-2 block text-xs font-semibold text-[#64788A]"
              >
                Experience level
              </label>
              <select
                id="career-level"
                value={selectedLevel}
                onChange={(event) => setSelectedLevel(event.target.value)}
                className="w-full rounded-xl border border-[#DFE7E1] bg-[#FCFDFB] px-3 py-3 text-sm text-[#192B3F] outline-none transition focus:border-[#27845A]"
              >
                {careerLevels.map((level) => (
                  <option key={level} value={level}>
                    {level === "All" ? "All Levels" : level}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="career-duration"
                className="mb-2 block text-xs font-semibold text-[#64788A]"
              >
                Duration
              </label>
              <select
                id="career-duration"
                value={selectedDuration}
                onChange={(event) => setSelectedDuration(event.target.value)}
                className="w-full rounded-xl border border-[#DFE7E1] bg-[#FCFDFB] px-3 py-3 text-sm text-[#192B3F] outline-none transition focus:border-[#27845A]"
              >
                {durations.map((duration) => (
                  <option key={duration} value={duration}>
                    {duration}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={clearFilters}
              disabled={!hasActiveFilters}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-[#64788A] transition hover:bg-[#EAF5EE] hover:text-[#27845A] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <X size={16} />
              Clear
            </button>
          </div>

          {/* Career cards */}
          {filteredCareers.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredCareers.map((career) => (
                <CareerCard key={career.id} career={career} />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-3xl border border-dashed border-[#C8DCD0] bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#DDEFE4] text-[#27845A]">
                <Search size={28} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#192B3F]">
                No matching careers yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#718397]">
                Try another search term or change your filters to explore
                more career options.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#27845A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#206C49]"
              >
                Clear all filters
                <ArrowRight size={17} />
              </button>
            </div>
          )}

          <p className="mt-6 text-xs leading-5 text-[#718397]">
            Learning durations are indicative, not guarantees of employment.
            Professional qualifications, licensing, and eligibility requirements
            vary by career and location.
          </p>
        </div>
      </section>

     
    </main>
  );
}

export default Careers;
