
import {
  Trophy,
  Target,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BriefcaseBusiness,
} from "lucide-react";

function AssessmentResults({
  results = [],
  onExploreCareer,
  onRetake,
}) {
  const topResults = [...results]
    .sort((a, b) => b.matchPercentage - a.matchPercentage)
    .slice(0, 5);

  return (
    <section className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8">

      {/* Completion message */}
      <div className="mb-10 text-center">

        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#DDEFE4] text-[#27845A] dark:bg-emerald-500/10 dark:text-emerald-400">
          <Trophy size={32} />
        </div>

        <span className="inline-flex items-center gap-2 rounded-full bg-[#DDEFE4] px-4 py-2 text-xs font-bold text-[#27845A] dark:bg-emerald-500/10 dark:text-emerald-400">
          <Sparkles size={14} />
          ASSESSMENT COMPLETED
        </span>

        <h1 className="mt-5 text-3xl font-bold text-[#192B3F] dark:text-white sm:text-4xl">
          Your Career Matches Are Here!
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400">
          Based on your interests, strengths and preferences,
          here are some career paths worth exploring.
        </p>

      </div>

      {/* Results heading */}
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DDEFE4] text-[#27845A] dark:bg-emerald-500/10 dark:text-emerald-400">
          <Target size={21} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-[#192B3F] dark:text-white">
            Your Top Career Matches
          </h2>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Explore careers that align with your assessment.
          </p>
        </div>
      </div>

      {/* Career result cards */}
      {topResults.length > 0 ? (
        <div className="space-y-4">

          {topResults.map((career, index) => (
            <div
              key={career.id || career.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-[#27845A]/50 dark:border-slate-800 dark:bg-slate-900 sm:p-6"
            >

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

                {/* Rank and career details */}
                <div className="flex min-w-0 flex-1 items-start gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DDEFE4] text-sm font-bold text-[#27845A] dark:bg-emerald-500/10 dark:text-emerald-400">
                    #{index + 1}
                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="text-base font-bold text-[#192B3F] dark:text-white">
                      {career.title}
                    </h3>

                    {career.category && (
                      <p className="mt-1 text-xs font-medium text-[#27845A] dark:text-emerald-400">
                        {career.category}
                      </p>
                    )}

                    <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                      {career.explanation || career.description}
                    </p>

                  </div>
                </div>

                {/* Match percentage */}
                <div className="shrink-0 sm:w-28">

                  <p className="text-lg font-bold text-[#27845A] dark:text-emerald-400">
                    {Math.round(career.matchPercentage)}%
                  </p>

                  <p className="text-xs text-slate-400">
                    Match score
                  </p>

                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-[#27845A]"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(0, career.matchPercentage)
                        )}%`,
                      }}
                    />
                  </div>

                </div>

              </div>

              {/* Explore button */}
              <div className="mt-5 flex justify-end border-t border-slate-100 pt-4 dark:border-slate-800">

                <button
                  type="button"
                  onClick={() => onExploreCareer?.(career)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#27845A] transition-colors hover:text-[#206F4B] dark:text-emerald-400"
                >
                  Explore Career
                  <ArrowRight size={16} />
                </button>

              </div>

            </div>
          ))}

        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
          <BriefcaseBusiness
            size={32}
            className="mx-auto mb-3 text-slate-400"
          />

          <h3 className="font-semibold text-[#192B3F] dark:text-white">
            No career matches available yet
          </h3>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Complete the assessment to discover your career matches.
          </p>
        </div>
      )}

      {/* Retake assessment */}
      <div className="mt-10 text-center">

        <button
          type="button"
          onClick={onRetake}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition-colors hover:border-[#27845A] hover:text-[#27845A] dark:border-slate-700 dark:text-slate-300"
        >
          <RotateCcw size={16} />
          Retake Assessment
        </button>

      </div>

    </section>
  );
}

export default AssessmentResults;
