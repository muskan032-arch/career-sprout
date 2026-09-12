import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  BookOpen,
  Trophy,
} from "lucide-react";

import { careers } from "../data/careers";

function Roadmap() {
  const { slug } = useParams();

  const career = careers.find(
    (item) => item.slug === slug
  );

  // Keep track of completed roadmap steps
  const [completedSteps, setCompletedSteps] = useState([]);

  if (!career) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-24 dark:bg-slate-950">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Roadmap Not Found
          </h1>

          <Link
            to="/careers"
            className="mt-8 inline-flex rounded-xl bg-indigo-600 px-6 py-3 text-white"
          >
            Back to Careers
          </Link>
        </div>
      </main>
    );
  }

  // Toggle roadmap step
  const toggleStep = (index) => {
    setCompletedSteps((previousSteps) => {
      if (previousSteps.includes(index)) {
        return previousSteps.filter(
          (step) => step !== index
        );
      }

      return [...previousSteps, index];
    });
  };

  // Calculate progress
  const progress =
    career.skills.length === 0
      ? 0
      : Math.round(
          (completedSteps.length / career.skills.length) * 100
        );

  const isCompleted =
    completedSteps.length === career.skills.length;

  return (
    <main className="min-h-screen bg-slate-50 transition-colors duration-300 dark:bg-slate-950">

      {/* =========================
          HEADER
      ========================== */}

      <section className="border-b border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-slate-900">

        <div className="mx-auto max-w-5xl px-6">

          <Link
            to={`/careers/${career.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
          >
            <ArrowLeft size={18} />
            Back to Career
          </Link>

          <div className="mt-8">

            <div className="flex items-center gap-4">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-3xl dark:bg-indigo-500/10">
                {career.icon}
              </div>

              <div>
                <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  Learning Roadmap
                </p>

                <h1 className="text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
                  {career.title}
                </h1>
              </div>

            </div>

            <p className="mt-6 max-w-2xl leading-7 text-slate-600 dark:text-slate-400">
              Follow this step-by-step roadmap to build the skills
              required for becoming a {career.title}.
            </p>

          </div>

        </div>

      </section>


      {/* =========================
          PROGRESS SECTION
      ========================== */}

      <section className="border-b border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-900">

        <div className="mx-auto max-w-5xl px-6">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Your Progress
              </p>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {completedSteps.length} of {career.skills.length} steps completed
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                {progress}%
              </p>
            </div>

          </div>

          {/* Progress Bar */}
          <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">

            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />

          </div>

        </div>

      </section>


      {/* =========================
          ROADMAP STEPS
      ========================== */}

      <section className="py-16">

        <div className="mx-auto max-w-5xl px-6">

          <div className="space-y-6">

            {career.skills.map((skill, index) => {
              const completed = completedSteps.includes(index);

              return (
                <div
                  key={skill}
                  className={`
                    rounded-3xl border p-6
                    transition-all duration-300
                    ${
                      completed
                        ? "border-indigo-200 bg-indigo-50/50 dark:border-indigo-500/30 dark:bg-indigo-500/5"
                        : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                    }
                  `}
                >

                  <div className="flex gap-5">

                    {/* Step Number */}
                    <button
                      type="button"
                      onClick={() => toggleStep(index)}
                      className={`
                        flex h-12 w-12 shrink-0
                        items-center justify-center
                        rounded-2xl
                        transition-all duration-300
                        ${
                          completed
                            ? "bg-indigo-600 text-white"
                            : "bg-slate-100 text-slate-500 hover:bg-indigo-100 hover:text-indigo-600 dark:bg-slate-800 dark:text-slate-400"
                        }
                      `}
                      aria-label={`Mark ${skill} as ${
                        completed ? "incomplete" : "completed"
                      }`}
                    >
                      {completed ? (
                        <CheckCircle2 size={22} />
                      ) : (
                        index + 1
                      )}
                    </button>


                    {/* Step Content */}
                    <div className="flex-1">

                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                            Step {index + 1}
                          </p>

                          <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                            Learn {skill}
                          </h2>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleStep(index)}
                          className={`
                            inline-flex items-center gap-2
                            rounded-xl px-4 py-2.5
                            text-sm font-semibold
                            transition
                            ${
                              completed
                                ? "bg-indigo-600 text-white hover:bg-indigo-700"
                                : "bg-slate-100 text-slate-700 hover:bg-indigo-600 hover:text-white dark:bg-slate-800 dark:text-slate-300"
                            }
                          `}
                        >
                          {completed ? (
                            <>
                              <CheckCircle2 size={17} />
                              Completed
                            </>
                          ) : (
                            <>
                              <Circle size={17} />
                              Mark Complete
                            </>
                          )}
                        </button>

                      </div>

                      <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
                        Learn the fundamentals of {skill}, practice regularly,
                        and build small projects to improve your understanding.
                      </p>

                      <div className="mt-5 flex flex-wrap gap-3">

                        <span className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          <BookOpen size={14} />
                          Learning Resources
                        </span>

                        <span className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                          Practice Project
                        </span>

                      </div>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>


          {/* =========================
              COMPLETION SECTION
          ========================== */}

          <div
            className={`
              mt-12 rounded-3xl p-8 text-center text-white
              ${
                isCompleted
                  ? "bg-emerald-600"
                  : "bg-indigo-600"
              }
            `}
          >

            <Trophy
              size={36}
              className="mx-auto"
            />

            <h2 className="mt-4 text-2xl font-bold">

              {isCompleted
                ? "Congratulations! 🎉"
                : "Keep Growing Your Skills"}

            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-indigo-100">

              {isCompleted
                ? `You completed all steps in the ${career.title} roadmap. Great work!`
                : "Complete each step, practice regularly, and build projects to become job-ready."
              }

            </p>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Roadmap;