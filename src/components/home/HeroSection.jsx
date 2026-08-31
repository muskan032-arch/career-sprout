import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Target,
} from "lucide-react";

import Button from "../common/Button";

function HeroStep({
  number,
  title,
  description,
  status,
  completed = false,
  active = false,
}) {
  return (
    <div className="relative z-10 flex items-center gap-4">
      <div
        className={`
          flex h-10 w-10 shrink-0 items-center justify-center
          rounded-full border-4 border-white text-xs font-bold shadow-sm
          dark:border-slate-900
          ${
            completed
              ? "bg-indigo-600 text-white"
              : active
              ? "bg-amber-400 text-slate-900"
              : "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500"
          }
        `}
      >
        {completed ? "✓" : number}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white md:text-base">
            {title}
          </h3>

          <span
            className={`
              whitespace-nowrap text-xs font-semibold
              ${
                completed
                  ? "text-indigo-600 dark:text-indigo-400"
                  : active
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-slate-400 dark:text-slate-500"
              }
            `}
          >
            {status}
          </span>
        </div>

        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 md:text-sm">
          {description}
        </p>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-50 transition-colors duration-300 dark:bg-slate-950">

      {/* Background Decorations */}
      <div className="absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-indigo-200/30 blur-3xl dark:bg-indigo-500/10" />

      <div className="absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-amber-200/20 blur-3xl dark:bg-amber-500/5" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-28 lg:py-32">

        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">

          {/* LEFT CONTENT */}
          <div className="max-w-2xl">

            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 shadow-sm dark:border-indigo-500/20 dark:bg-slate-900">
              <Sparkles
                size={16}
                className="text-indigo-600 dark:text-indigo-400"
              />

              <span className="text-xs font-bold tracking-wide text-indigo-700 dark:text-indigo-300 sm:text-sm">
                CAREER DISCOVERY MADE SIMPLE
              </span>
            </div>

            {/* Heading */}
            <h1 className="mt-7 text-5xl font-bold leading-[1.05] tracking-tight text-slate-950 dark:text-white md:text-6xl lg:text-7xl">
              Find Your Career.

              <span className="mt-2 block text-indigo-600 dark:text-indigo-400">
                Build Your Future.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300 md:text-xl">
              Discover career paths that match your interests,
              understand the skills you need, and follow a clear
              journey from learning to becoming job-ready.
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">

              <Button
                to="/assessment"
                className="bg-indigo-600 px-7 py-3.5 text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-700"
              >
                Discover Your Career
                <ArrowRight size={18} className="ml-2" />
              </Button>

              <Button
                to="/careers"
                variant="secondary"
                className="border-slate-200 px-7 py-3.5 text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
              >
                Explore Careers
              </Button>

            </div>

            {/* Benefits */}
            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-4">

              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <CheckCircle2
                  size={17}
                  className="text-indigo-600 dark:text-indigo-400"
                />
                Personalized guidance
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <CheckCircle2
                  size={17}
                  className="text-indigo-600 dark:text-indigo-400"
                />
                Skill-based roadmaps
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <CheckCircle2
                  size={17}
                  className="text-indigo-600 dark:text-indigo-400"
                />
                Career preparation
              </div>

            </div>

          </div>

          {/* RIGHT CAREER CARD */}
          <div className="relative mx-auto w-full max-w-xl">

            {/* Main Card */}
            <div className="relative rounded-[2rem] border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-900/10 transition-colors duration-300 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/30 md:p-8">

              {/* Card Header */}
              <div className="flex items-start justify-between">

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Your Career Journey
                  </p>

                  <h2 className="mt-1 text-xl font-bold text-slate-950 dark:text-white md:text-2xl">
                    Full Stack Developer
                  </h2>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 dark:bg-indigo-500/15">
                  <Target
                    size={24}
                    className="text-indigo-600 dark:text-indigo-400"
                  />
                </div>

              </div>

              {/* Career Match */}
              <div className="mt-7 rounded-2xl bg-indigo-50 p-5 dark:bg-indigo-500/10">

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Career Match
                    </p>

                    <p className="mt-1 text-3xl font-bold text-indigo-700 dark:text-indigo-400">
                      87%
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Based on
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
                      Skills & Interests
                    </p>
                  </div>

                </div>

              </div>

              {/* Progress */}
              <div className="mt-7">

                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    Roadmap Progress
                  </span>

                  <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                    68%
                  </span>
                </div>

                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className="h-full w-[68%] rounded-full bg-indigo-600 dark:bg-indigo-500" />
                </div>

              </div>

              {/* Steps */}
              <div className="relative mt-8 space-y-6">

                <div className="absolute bottom-5 left-5 top-5 w-px bg-slate-200 dark:bg-slate-700" />

                <HeroStep
                  number="01"
                  title="Foundation"
                  description="HTML • CSS • JavaScript"
                  status="Completed"
                  completed
                />

                <HeroStep
                  number="02"
                  title="Core Skills"
                  description="React • Git • APIs"
                  status="Completed"
                  completed
                />

                <HeroStep
                  number="03"
                  title="Advanced Skills"
                  description="Node.js • MongoDB"
                  status="In Progress"
                  active
                />

                <HeroStep
                  number="04"
                  title="Job Ready"
                  description="Projects • Portfolio • Interview"
                  status="Next"
                />

              </div>

            </div>

            {/* Floating Career Match */}
            <div className="absolute -right-5 top-20 hidden rounded-2xl border border-indigo-100 bg-white px-5 py-4 shadow-xl dark:border-indigo-500/20 dark:bg-slate-900 dark:shadow-black/30 lg:block">

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Career Match
              </p>

              <p className="mt-1 text-xl font-bold text-indigo-600 dark:text-indigo-400">
                87%
              </p>

            </div>

            {/* Floating Milestone */}
            <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/30 lg:flex">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-500/15">
                🏆
              </div>

              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Milestone
                </p>

                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  2 Skills Completed
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HeroSection;