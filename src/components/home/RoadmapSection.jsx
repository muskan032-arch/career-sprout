import { ArrowRight, CheckCircle2, Circle } from "lucide-react";

import Button from "../common/Button";

function RoadmapSection() {
  const roadmapSteps = [
    {
      number: "01",
      title: "Foundation",
      description: "Build strong fundamentals and understand the basics.",
      status: "completed",
    },
    {
      number: "02",
      title: "Core Skills",
      description: "Develop the essential skills required for your career.",
      status: "completed",
    },
    {
      number: "03",
      title: "Projects",
      description: "Turn your knowledge into practical experience.",
      status: "active",
    },
    {
      number: "04",
      title: "Portfolio",
      description: "Showcase your skills, projects and achievements.",
      status: "upcoming",
    },
    {
      number: "05",
      title: "Career Ready",
      description: "Prepare for internships, interviews and opportunities.",
      status: "upcoming",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 text-white md:py-28 lg:py-32">

      {/* Background decoration */}
      <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl" />

      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">

          {/* LEFT CONTENT */}
          <div>

            <div className="inline-flex items-center rounded-full border border-indigo-400/20 bg-indigo-500/10 px-4 py-2">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-300">
                Your Growth Path
              </span>
            </div>

            <h2 className="mt-7 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Don't Just Choose
              <span className="block text-slate-400">
                a Career.
              </span>

              <span className="mt-2 block text-indigo-400">
                Build Toward It.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              Follow a clear and structured roadmap that helps you move from
              learning the fundamentals to building projects, creating your
              portfolio and preparing for real career opportunities.
            </p>

            {/* Highlights */}
            <div className="mt-9 space-y-4">

              <div className="flex items-center gap-3 text-sm text-slate-300">
                <CheckCircle2 size={18} className="text-indigo-400" />
                Clear step-by-step learning journey
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-300">
                <CheckCircle2 size={18} className="text-indigo-400" />
                Skills focused on real career goals
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-300">
                <CheckCircle2 size={18} className="text-indigo-400" />
                Track your progress as you grow
              </div>

            </div>

            <div className="mt-10">
              <Button
                to="/careers"
                className="bg-indigo-600 px-7 py-3.5 text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-500"
              >
                Explore Career Roadmaps
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </div>

          </div>


          {/* RIGHT ROADMAP */}
          <div className="relative">

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm md:p-9">

              <div className="mb-8 flex items-center justify-between">

                <div>
                  <p className="text-sm text-slate-400">
                    Your Career Roadmap
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-white">
                    Progress Your Skills
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 text-xl">
                  🚀
                </div>

              </div>


              {/* Progress */}
              <div className="mb-9 rounded-2xl border border-white/5 bg-white/5 p-5">

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Your Progress
                    </p>

                    <p className="mt-1 text-2xl font-bold text-white">
                      40% Complete
                    </p>
                  </div>

                  <span className="text-sm font-semibold text-indigo-400">
                    Keep Growing
                  </span>

                </div>

                <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-[40%] rounded-full bg-indigo-500" />
                </div>

              </div>


              {/* Roadmap Steps */}
              <div className="relative space-y-7">

                {/* Connecting Line */}
                <div className="absolute bottom-5 left-5 top-5 w-px bg-slate-700" />

                {roadmapSteps.map((step) => (
                  <RoadmapStep
                    key={step.number}
                    {...step}
                  />
                ))}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}


function RoadmapStep({
  number,
  title,
  description,
  status,
}) {
  const isCompleted = status === "completed";
  const isActive = status === "active";

  return (
    <div className="relative z-10 flex gap-5">

      {/* Number / Icon */}
      <div
        className={`
          flex h-10 w-10 shrink-0 items-center justify-center
          rounded-full border-4 border-slate-950 text-xs font-bold
          ${
            isCompleted
              ? "bg-indigo-600 text-white"
              : isActive
              ? "bg-amber-400 text-slate-900"
              : "bg-slate-800 text-slate-400"
          }
        `}
      >
        {isCompleted ? (
          <CheckCircle2 size={18} />
        ) : (
          number
        )}
      </div>


      {/* Content */}
      <div className="min-w-0 flex-1 pb-1">

        <div className="flex items-center justify-between gap-4">

          <h4
            className={`font-bold ${
              isActive || isCompleted
                ? "text-white"
                : "text-slate-400"
            }`}
          >
            {title}
          </h4>

          {isCompleted && (
            <span className="text-xs font-semibold text-indigo-400">
              Completed
            </span>
          )}

          {isActive && (
            <span className="text-xs font-semibold text-amber-400">
              In Progress
            </span>
          )}

          {status === "upcoming" && (
            <Circle
              size={14}
              className="text-slate-600"
            />
          )}

        </div>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          {description}
        </p>

      </div>

    </div>
  );
}

export default RoadmapSection;