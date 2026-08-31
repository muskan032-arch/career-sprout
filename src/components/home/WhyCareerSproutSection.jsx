import {
  Compass,
  Target,
  Sprout,
  Wrench,
  TrendingUp,
  Rocket,
} from "lucide-react";


function BenefitCard({
  icon,
  title,
  description,
}) {
  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">

      {/* Icon */}
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition-transform duration-300 group-hover:scale-110 dark:bg-indigo-500/15 dark:text-indigo-400">
        {icon}
      </div>

      {/* Content */}
      <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
        {description}
      </p>

    </div>
  );
}


function WhyCareerSproutSection() {
  const benefits = [
    {
      icon: <Compass size={25} />,
      title: "Clear Direction",
      description:
        "Understand where you are going before investing your time and effort in learning.",
    },

    {
      icon: <Target size={25} />,
      title: "Personalized Guidance",
      description:
        "Connect your interests and current skills with suitable career paths.",
    },

    {
      icon: <Sprout size={25} />,
      title: "Skill Growth",
      description:
        "Follow structured roadmaps and focus on the skills that matter most.",
    },

    {
      icon: <Wrench size={25} />,
      title: "Practical Projects",
      description:
        "Turn knowledge into experience through meaningful career-focused projects.",
    },

    {
      icon: <TrendingUp size={25} />,
      title: "Progress Tracking",
      description:
        "Track your roadmap, skills, and projects as you continue to grow.",
    },

    {
      icon: <Rocket size={25} />,
      title: "Career Preparation",
      description:
        "Prepare your portfolio, resume, interviews, and your next career opportunity.",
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
              Why CareerSprout
            </span>
          </div>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl lg:text-5xl">
            Everything You Need
            <span className="block text-indigo-600 dark:text-indigo-400">
              In One Career Journey.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400 md:text-lg">
            Instead of searching across multiple platforms, bring career
            discovery, skill development, projects, and career preparation
            together in one structured journey.
          </p>

        </div>


        {/* =========================
            BENEFIT CARDS
        ========================== */}

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {benefits.map((benefit) => (
            <BenefitCard
              key={benefit.title}
              {...benefit}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyCareerSproutSection;