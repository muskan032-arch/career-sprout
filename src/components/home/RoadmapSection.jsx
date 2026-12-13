
import { ArrowRight, CheckCircle2, Circle } from "lucide-react";
import Button from "../common/Button";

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
    description: "Develop essential skills for your career.",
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
    description: "Showcase your skills and achievements.",
    status: "upcoming",
  },
  {
    number: "05",
    title: "Career Ready",
    description: "Prepare for internships and interviews.",
    status: "upcoming",
  },
];

function RoadmapStep({ number, title, description, status }) {
  const isCompleted = status === "completed";
  const isActive = status === "active";

  return (
    <div className="relative z-10 flex gap-3">
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[3px] border-slate-950 text-[10px] font-bold ${
          isCompleted
            ? "bg-indigo-600 text-white"
            : isActive
            ? "bg-amber-400 text-slate-900"
            : "bg-slate-800 text-slate-400"
        }`}
      >
        {isCompleted ? <CheckCircle2 size={16} /> : number}
      </div>

      <div className="min-w-0 flex-1 pb-1">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <h4
            className={`text-sm font-bold ${
              isActive || isCompleted ? "text-white" : "text-slate-400"
            }`}
          >
            {title}
          </h4>

          {isCompleted && (
            <span className="text-[10px] font-semibold text-indigo-400">
              Completed
            </span>
          )}

          {isActive && (
            <span className="text-[10px] font-semibold text-amber-400">
              In Progress
            </span>
          )}

          {status === "upcoming" && (
            <Circle size={12} className="text-slate-600" />
          )}
        </div>

        <p className="mt-1 text-xs leading-5 text-slate-400">
          {description}
        </p>
      </div>
    </div>
  );
}

function RoadmapSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-12 text-white md:py-16">
      {/* Background decoration */}
      <div className="absolute -right-40 top-0 h-80 w-80 rounded-full bg-indigo-600/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1.5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300">
                Your Growth Path
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              Don't Just Choose a Career.
              <span className="mt-1 block text-indigo-400">
                Build Toward It.
              </span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">
              Move from learning the fundamentals to building projects,
              creating your portfolio, and preparing for career opportunities.
            </p>

            {/* Highlights */}
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 size={16} className="shrink-0 text-indigo-400" />
                Step-by-step learning
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 size={16} className="shrink-0 text-indigo-400" />
                Career-focused skills
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-300 sm:col-span-2">
                <CheckCircle2 size={16} className="shrink-0 text-indigo-400" />
                Track your growth and progress
              </div>
            </div>

            <div className="mt-6">
              <Button
                to="/careers"
                className="bg-indigo-600 px-5 py-3 text-sm text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-500"
              >
                Explore Career Roadmaps
                <ArrowRight size={17} className="ml-2" />
              </Button>
            </div>
          </div>

          {/* Right Roadmap */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm md:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">
                  Your Career Roadmap
                </p>

                <h3 className="mt-1 text-xl font-bold text-white">
                  Progress Your Skills
                </h3>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-lg">
                🚀
              </div>
            </div>

            {/* Progress */}
            <div className="mb-5 rounded-xl border border-white/5 bg-white/5 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">
                    Your Progress
                  </p>

                  <p className="mt-1 text-xl font-bold text-white">
                    40% Complete
                  </p>
                </div>

                <span className="text-xs font-semibold text-indigo-400">
                  Keep Growing
                </span>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-[40%] rounded-full bg-indigo-500" />
              </div>
            </div>

            {/* Roadmap Steps */}
            <div className="relative space-y-4">
              <div className="absolute bottom-4 left-4 top-4 w-px bg-slate-700" />

              {roadmapSteps.map((step) => (
                <RoadmapStep key={step.number} {...step} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RoadmapSection;
