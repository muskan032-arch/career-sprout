import {
  ArrowUpRight,
  Clock,
  BarChart3,
  Code2,
} from "lucide-react";

import { Link } from "react-router-dom";


function CareerCard({ career }) {
  const {
    slug,
    title,
    category,
    level,
    duration,
    icon,
    description,
    skills,
  } = career;

  const levelStyles = {
    Beginner:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",

    Intermediate:
      "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",

    Advanced:
      "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400",
  };

  return (
    <div
      className="
        group flex h-full flex-col
        rounded-3xl border border-slate-200
        bg-white p-7
        transition-all duration-300
        hover:-translate-y-2 hover:shadow-xl
        dark:border-slate-800
        dark:bg-slate-900
        dark:hover:border-slate-700
      "
    >
      {/* Top Section */}
      <div className="flex items-start justify-between gap-4">

        {/* Icon */}
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-2xl dark:bg-indigo-500/10">
          {icon}
        </div>

        {/* Level */}
        <span
          className={`
            rounded-full px-3 py-1.5
            text-xs font-bold
            ${levelStyles[level]}
          `}
        >
          {level}
        </span>

      </div>


      {/* Category */}
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
        {category}
      </p>


      {/* Career Title */}
      <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
        {title}
      </h3>


      {/* Description */}
      <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
        {description}
      </p>


      {/* Career Information */}
      <div className="mt-6 grid grid-cols-2 gap-3">

        {/* Duration */}
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">

          <div className="flex items-center gap-2">
            <Clock
              size={15}
              className="text-indigo-600 dark:text-indigo-400"
            />

            <span className="text-xs text-slate-500 dark:text-slate-400">
              Duration
            </span>
          </div>

          <p className="mt-2 text-sm font-bold text-slate-800 dark:text-white">
            {duration}
          </p>

        </div>


        {/* Level */}
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">

          <div className="flex items-center gap-2">
            <BarChart3
              size={15}
              className="text-indigo-600 dark:text-indigo-400"
            />

            <span className="text-xs text-slate-500 dark:text-slate-400">
              Level
            </span>
          </div>

          <p className="mt-2 text-sm font-bold text-slate-800 dark:text-white">
            {level}
          </p>

        </div>

      </div>


      {/* Skills */}
      <div className="mt-6">

        <div className="flex items-center gap-2">

          <Code2
            size={16}
            className="text-indigo-600 dark:text-indigo-400"
          />

          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            Key Skills
          </p>

        </div>

        <div className="mt-3 flex flex-wrap gap-2">

          {skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="
                rounded-lg bg-indigo-50
                px-3 py-1.5
                text-xs font-medium
                text-indigo-700
                dark:bg-indigo-500/10
                dark:text-indigo-300
              "
            >
              {skill}
            </span>
          ))}

        </div>

      </div>


      {/* Button */}
      <div className="mt-auto pt-7">

        <Link
          to={`/careers/${slug}`}
          className="
            flex items-center justify-between
            rounded-xl
            border border-slate-200
            px-5 py-3.5
            text-sm font-semibold
            text-slate-700
            transition-all duration-300
            hover:border-indigo-200
            hover:bg-indigo-50
            hover:text-indigo-700
            dark:border-slate-700
            dark:text-slate-300
            dark:hover:border-indigo-500/40
            dark:hover:bg-indigo-500/10
            dark:hover:text-indigo-300
          "
        >
          Explore Career

          <ArrowUpRight
            size={18}
            className="
              transition-transform duration-300
              group-hover:translate-x-1
              group-hover:-translate-y-1
            "
          />

        </Link>

      </div>

    </div>
  );
}

export default CareerCard;