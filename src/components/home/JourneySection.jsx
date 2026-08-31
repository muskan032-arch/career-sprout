import {
  Compass,
  Target,
  BookOpen,
  Code2,
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";

import Button from "../common/Button";


function JourneyCard({
  number,
  icon,
  title,
  description,
  accent,
}) {
  const accentStyles = {
    indigo: {
      icon: "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
      number: "text-indigo-600 dark:text-indigo-400",
    },

    sky: {
      icon: "bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400",
      number: "text-sky-600 dark:text-sky-400",
    },

    violet: {
      icon: "bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
      number: "text-violet-600 dark:text-violet-400",
    },

    amber: {
      icon: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
      number: "text-amber-600 dark:text-amber-400",
    },

    rose: {
      icon: "bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400",
      number: "text-rose-600 dark:text-rose-400",
    },
  };

  const style =
    accentStyles[accent] || accentStyles.indigo;

  return (
    <div className="relative z-10 text-center">

      {/* Icon */}
      <div
        className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl shadow-sm transition-transform duration-300 hover:scale-105 ${style.icon}`}
      >
        {icon}
      </div>

      {/* Step Number */}
      <p
        className={`mt-5 text-xs font-bold tracking-[0.18em] ${style.number}`}
      >
        STEP {number}
      </p>

      {/* Title */}
      <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
        {title}
      </h3>

      {/* Description */}
      <p className="mx-auto mt-3 max-w-[220px] text-sm leading-6 text-slate-600 dark:text-slate-400">
        {description}
      </p>

    </div>
  );
}


function JourneySection() {
  const journeySteps = [
    {
      number: "01",
      icon: <Compass size={26} />,
      title: "Discover",
      description:
        "Explore different career fields and understand your options.",
      accent: "indigo",
    },

    {
      number: "02",
      icon: <Target size={26} />,
      title: "Assess",
      description:
        "Understand your interests, strengths, and current skills.",
      accent: "sky",
    },

    {
      number: "03",
      icon: <BookOpen size={26} />,
      title: "Learn",
      description:
        "Identify the knowledge and skills needed for your chosen path.",
      accent: "violet",
    },

    {
      number: "04",
      icon: <Code2 size={26} />,
      title: "Build",
      description:
        "Work on projects and gain practical experience.",
      accent: "amber",
    },

    {
      number: "05",
      icon: <BriefcaseBusiness size={26} />,
      title: "Prepare",
      description:
        "Build your portfolio and prepare for real opportunities.",
      accent: "rose",
    },
  ];

  return (
    <section className="bg-slate-50 py-24 transition-colors duration-300 dark:bg-slate-900 md:py-28 lg:py-32">

      <div className="mx-auto max-w-7xl px-6">

        {/* =========================
            SECTION HEADING
        ========================== */}

        <div className="mx-auto max-w-3xl text-center">

          <div className="inline-flex items-center rounded-full bg-indigo-50 px-4 py-2 dark:bg-indigo-500/10">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
              Your Career Journey
            </span>
          </div>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl lg:text-5xl">
            From Confused to
            <span className="block text-indigo-600 dark:text-indigo-400">
              Career-Ready.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400 md:text-lg">
            You don't need to figure everything out at once.
            Follow a simple journey designed to help you understand
            your direction and grow step by step.
          </p>

        </div>


        {/* =========================
            JOURNEY STEPS
        ========================== */}

        <div className="relative mt-16">

          {/* Desktop Connecting Line */}

          <div className="absolute left-[10%] right-[10%] top-8 hidden h-px bg-slate-200 dark:bg-slate-700 lg:block" />


          {/* Steps */}

          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">

            {journeySteps.map((step) => (
              <JourneyCard
                key={step.number}
                {...step}
              />
            ))}

          </div>

        </div>


        {/* =========================
            CTA
        ========================== */}

        <div className="mt-16 text-center">

          <Button
            to="/assessment"
            variant="primary"
            className="bg-indigo-600 px-7 py-3.5 text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-700"
          >
            Start Your Journey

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

export default JourneySection;