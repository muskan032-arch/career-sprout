
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { careerCategories } from "../../data/categories";

function CareerCategoriesSection() {
  return (
    <section className="bg-white py-12 transition-colors duration-300 dark:bg-slate-950 md:py-16">
      <div className="mx-auto max-w-7xl px-5 md:px-6">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1.5 dark:bg-indigo-500/10">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
              Explore Opportunities
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl">
            Find a Career That{" "}
            <span className="text-indigo-600 dark:text-indigo-400">
              Fits You.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300 md:text-base">
            Explore career fields and discover paths that match
            your interests, strengths, and future goals.
          </p>
        </div>

        {/* Career Cards */}
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {careerCategories.map((category) => (
            <CareerCategoryCard
              key={category.id}
              {...category}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 text-center">
          <Link
            to="/careers"
            className="
              group inline-flex items-center gap-2 rounded-xl
              border border-indigo-100 bg-indigo-50
              px-5 py-3 text-sm font-semibold
              text-indigo-700 transition-all duration-300
              hover:border-indigo-200 hover:bg-indigo-100
              dark:border-indigo-500/20 dark:bg-indigo-500/10
              dark:text-indigo-300 dark:hover:bg-indigo-500/20
            "
          >
            Explore All Career Paths
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

      </div>
    </section>
  );
}

function CareerCategoryCard({
  icon,
  title,
  description,
  careersCount,
  accent = "indigo",
}) {
  const accentStyles = {
    indigo: {
      icon: "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
      count: "text-indigo-600 dark:text-indigo-400",
      hover: "hover:border-indigo-200 dark:hover:border-indigo-500/50",
    },
    sky: {
      icon: "bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400",
      count: "text-sky-600 dark:text-sky-400",
      hover: "hover:border-sky-200 dark:hover:border-sky-500/50",
    },
    violet: {
      icon: "bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
      count: "text-violet-600 dark:text-violet-400",
      hover: "hover:border-violet-200 dark:hover:border-violet-500/50",
    },
    amber: {
      icon: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
      count: "text-amber-600 dark:text-amber-400",
      hover: "hover:border-amber-200 dark:hover:border-amber-500/50",
    },
  };

  const style = accentStyles[accent] || accentStyles.indigo;

  return (
    <Link
      to="/careers"
      className={`
        group flex min-h-[230px] flex-col rounded-2xl
        border border-slate-200 bg-white p-5
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-lg
        dark:border-slate-800 dark:bg-slate-900
        dark:hover:shadow-black/30
        ${style.hover}
      `}
    >
      {/* Icon */}
      <div
        className={`
          flex h-11 w-11 items-center justify-center
          rounded-xl text-xl
          ${style.icon}
        `}
      >
        {icon}
      </div>

      {/* Content */}
      <div className="mt-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-5 text-slate-600 dark:text-slate-300">
          {description}
        </p>
      </div>

      {/* Bottom */}
      <div className="mt-auto flex items-center justify-between pt-5">
        <span className={`text-xs font-bold ${style.count}`}>
          {careersCount} Careers
        </span>

        <div
          className="
            flex h-8 w-8 items-center justify-center rounded-full
            bg-slate-50 transition-all duration-300
            group-hover:bg-slate-100
            dark:bg-slate-800 dark:group-hover:bg-slate-700
          "
        >
          <ArrowUpRight
            size={17}
            className="
              text-slate-400 transition-all duration-300
              group-hover:translate-x-0.5
              group-hover:-translate-y-0.5
              group-hover:text-slate-700
              dark:text-slate-500 dark:group-hover:text-slate-200
            "
          />
        </div>
      </div>
    </Link>
  );
}

export default CareerCategoriesSection;
