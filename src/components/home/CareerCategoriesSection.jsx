import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { careerCategories } from "../../data/categories";

function CareerCategoriesSection() {
  return (
    <section className="bg-white py-24 transition-colors duration-300 dark:bg-slate-950 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="inline-flex items-center rounded-full bg-indigo-50 px-4 py-2 dark:bg-indigo-500/10">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
              Explore Opportunities
            </span>
          </div>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl lg:text-5xl">
            Find a Career That
            <span className="block text-indigo-600 dark:text-indigo-400">
              Fits You.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 md:text-lg">
            Explore different career fields, understand your options,
            and discover paths that match your interests, strengths,
            and future goals.
          </p>

        </div>

        {/* Career Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {careerCategories.map((category) => (
            <CareerCategoryCard
              key={category.id}
              {...category}
            />
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">

          <Link
            to="/careers"
            className="
              group inline-flex items-center gap-3 rounded-xl
              border border-indigo-100 bg-indigo-50
              px-6 py-3.5 text-sm font-semibold
              text-indigo-700
              transition-all duration-300
              hover:border-indigo-200 hover:bg-indigo-100

              dark:border-indigo-500/20
              dark:bg-indigo-500/10
              dark:text-indigo-300
              dark:hover:border-indigo-500/40
              dark:hover:bg-indigo-500/20
            "
          >
            Explore All Career Paths

            <ArrowUpRight
              size={18}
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

  const style =
    accentStyles[accent] || accentStyles.indigo;

  return (
    <Link
      to="/careers"
      className={`
        group relative flex min-h-[330px] flex-col
        rounded-3xl border border-slate-200
        bg-white p-7
        transition-all duration-300
        hover:-translate-y-2 hover:shadow-xl

        dark:border-slate-800
        dark:bg-slate-900
        dark:hover:shadow-black/30

        ${style.hover}
      `}
    >

      {/* Icon */}
      <div
        className={`
          flex h-14 w-14 items-center justify-center
          rounded-2xl text-2xl
          ${style.icon}
        `}
      >
        {icon}
      </div>

      {/* Content */}
      <div className="mt-7">

        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          {title}
        </h3>

        <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {description}
        </p>

      </div>

      {/* Bottom */}
      <div className="mt-auto flex items-center justify-between pt-8">

        <span
          className={`text-sm font-bold ${style.count}`}
        >
          {careersCount} Careers
        </span>

        <div className="
          flex h-10 w-10 items-center justify-center
          rounded-full bg-slate-50
          transition-all duration-300
          group-hover:bg-slate-100

          dark:bg-slate-800
          dark:group-hover:bg-slate-700
        ">
          <ArrowUpRight
            size={18}
            className="
              text-slate-400
              transition-all duration-300
              group-hover:translate-x-0.5
              group-hover:-translate-y-0.5
              group-hover:text-slate-700

              dark:text-slate-500
              dark:group-hover:text-slate-200
            "
          />
        </div>

      </div>

    </Link>
  );
}

export default CareerCategoriesSection;