
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Clock3,
  BarChart3,
  Code2,
} from "lucide-react";

function CareerCard({ career }) {
  const {
    slug,
    title,
    category,
    level,
    duration,
    icon,
    description,
    skills = [],
  } = career;

  const levelStyles = {
    Beginner: "bg-[#DDEFE4] text-[#23744F]",
    Intermediate: "bg-[#FFF0D6] text-[#92530A]",
    Advanced: "bg-[#FCE7E8] text-[#A82B3B]",
  };

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-[#DFEAE2] bg-white p-5 shadow-[0_3px_14px_rgba(25,43,63,0.035)] transition duration-300 hover:-translate-y-1 hover:border-[#A8D3B7] hover:shadow-[0_14px_35px_rgba(39,132,90,0.10)] sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#DDEFE4] text-2xl transition group-hover:scale-105">
          {icon}
        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-bold ${
            levelStyles[level] || "bg-[#EDF2F5] text-[#526D80]"
          }`}
        >
          {level}
        </span>
      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-[#27845A]">
        {category}
      </p>

      <h3 className="mt-2 text-lg font-bold leading-snug text-[#192B3F]">
        {title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-6 text-[#6C8091]">
        {description}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#657B8C]">
        <span className="inline-flex items-center gap-1.5">
          <Clock3 size={14} className="text-[#27845A]" />
          {duration}
        </span>

        <span className="inline-flex items-center gap-1.5">
          <BarChart3
            size={14}
            className={
              level === "Advanced"
                ? "text-[#D97706]"
                : "text-[#27845A]"
            }
          />
          {level}
        </span>
      </div>

      {skills.length > 0 && (
        <div className="mt-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#526D80]">
            <Code2 size={15} className="text-[#27845A]" />
            Key skills
          </div>

          <div className="mt-2.5 flex flex-wrap gap-2">
            {skills.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-[#EAF5EE] px-2.5 py-1 text-[11px] font-medium text-[#287653]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      <Link
        to={`/careers/${slug}`}
        className="mt-6 inline-flex w-fit items-center gap-3 rounded-lg bg-[#27845A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#206C49] focus:outline-none focus:ring-4 focus:ring-[#27845A]/20"
      >
        Explore Career
        <ArrowUpRight
          size={17}
          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </Link>
    </article>
  );
}

export default CareerCard;
