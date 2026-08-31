import {
  Code2,
  Database,
  BrainCircuit,
  Palette,
  ShieldCheck,
  Cloud,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import Button from "../common/Button";


function PopularCareerCard({
  icon,
  title,
  category,
  description,
  skills,
  accent = "indigo",
}) {
  const accentStyles = {
    indigo: {
      icon: "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
      category: "text-indigo-600 dark:text-indigo-400",
    },

    sky: {
      icon: "bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400",
      category: "text-sky-600 dark:text-sky-400",
    },

    violet: {
      icon: "bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
      category: "text-violet-600 dark:text-violet-400",
    },

    amber: {
      icon: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
      category: "text-amber-600 dark:text-amber-400",
    },

    rose: {
      icon: "bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400",
      category: "text-rose-600 dark:text-rose-400",
    },

    cyan: {
      icon: "bg-cyan-100 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-400",
      category: "text-cyan-600 dark:text-cyan-400",
    },
  };

  const style = accentStyles[accent] || accentStyles.indigo;

  return (
    <Link
      to="/careers"
      className="group flex min-h-[330px] flex-col rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
    >
      {/* Top */}
      <div className="flex items-start justify-between">

        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${style.icon}`}
        >
          {icon}
        </div>

        <ArrowRight
          size={19}
          className="text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-indigo-600 dark:text-slate-600 dark:group-hover:text-indigo-400"
        />

      </div>


      {/* Content */}
      <div className="mt-7">

        <p
          className={`text-xs font-bold uppercase tracking-[0.16em] ${style.category}`}
        >
          {category}
        </p>

        <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
          {title}
        </h3>

        <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
          {description}
        </p>

      </div>


      {/* Skills */}
      <div className="mt-auto flex flex-wrap gap-2 pt-7">

        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
          >
            {skill}
          </span>
        ))}

      </div>

    </Link>
  );
}


function PopularCareers() {
  const careers = [
    {
      icon: <Code2 size={25} />,
      title: "Full Stack Developer",
      category: "Technology",
      description:
        "Build complete web applications across frontend and backend technologies.",
      skills: ["React", "Node.js", "MongoDB"],
      accent: "indigo",
    },

    {
      icon: <Database size={25} />,
      title: "Data Analyst",
      category: "Data & Analytics",
      description:
        "Transform data into useful insights that support smarter decisions.",
      skills: ["SQL", "Python", "Power BI"],
      accent: "sky",
    },

    {
      icon: <BrainCircuit size={25} />,
      title: "AI / ML Engineer",
      category: "Artificial Intelligence",
      description:
        "Build intelligent systems using data, machine learning, and modern AI.",
      skills: ["Python", "ML", "TensorFlow"],
      accent: "violet",
    },

    {
      icon: <Palette size={25} />,
      title: "UI/UX Designer",
      category: "Design",
      description:
        "Design meaningful and intuitive digital experiences for real users.",
      skills: ["Figma", "UX", "Prototyping"],
      accent: "amber",
    },

    {
      icon: <ShieldCheck size={25} />,
      title: "Cybersecurity Analyst",
      category: "Security",
      description:
        "Protect systems, networks, and digital information from cyber threats.",
      skills: ["Networking", "Linux", "Security"],
      accent: "rose",
    },

    {
      icon: <Cloud size={25} />,
      title: "Cloud Engineer",
      category: "Cloud & DevOps",
      description:
        "Build, manage, and scale modern cloud infrastructure and services.",
      skills: ["AWS", "Docker", "Linux"],
      accent: "cyan",
    },
  ];

  return (
    <section className="bg-white py-24 transition-colors duration-300 dark:bg-slate-950 md:py-28 lg:py-32">

      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="inline-flex items-center rounded-full bg-indigo-50 px-4 py-2 dark:bg-indigo-500/10">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
              Popular Paths
            </span>
          </div>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl lg:text-5xl">
            Explore Careers
            <span className="block text-indigo-600 dark:text-indigo-400">
              Students Love.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400 md:text-lg">
            Explore some of the most popular career paths and discover
            the skills you need to start building your future.
          </p>

        </div>


        {/* Career Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {careers.map((career) => (
            <PopularCareerCard
              key={career.title}
              {...career}
            />
          ))}

        </div>


        {/* CTA */}
        <div className="mt-14 text-center">

          <Button
            to="/careers"
            variant="secondary"
            className="border-indigo-200 px-7 py-3.5 text-indigo-700 hover:bg-indigo-50 dark:border-indigo-500/30 dark:bg-transparent dark:text-indigo-300 dark:hover:bg-indigo-500/10"
          >
            Explore All Careers

            <ArrowRight
              size={18}
              className="ml-2"
            />

          </Button>

        </div>

      </div>

    </section>
  );
}

export default PopularCareers;