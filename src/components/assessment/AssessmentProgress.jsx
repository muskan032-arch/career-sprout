
import { Check } from "lucide-react";

const steps = [
  "Personal Profile",
  "Interests",
  "Skills & Strengths",
  "Work Preferences",
  "Career Goals",
];

function AssessmentProgress({ currentStep = 0 }) {
  const progress = Math.round(
    ((currentStep + 1) / steps.length) * 100
  );

  return (
    <section className="mx-auto w-full max-w-4xl px-5 py-8 sm:px-8">

      {/* Progress heading */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[#192B3F] dark:text-white">
            Step {currentStep + 1} of {steps.length}
          </p>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {steps[currentStep]}
          </p>
        </div>

        <span className="text-sm font-bold text-[#27845A]">
          {progress}% completed
        </span>
      </div>

      {/* Progress bar */}
      <div
        className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Assessment progress"
      >
        <div
          className="h-full rounded-full bg-[#27845A] transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Step indicators */}
      <div className="mt-6 grid grid-cols-5 gap-2">
        {steps.map((step, index) => {
          const completed = index < currentStep;
          const active = index === currentStep;

          return (
            <div key={step} className="flex flex-col items-center gap-2">

              <div
                className={`
                  flex h-8 w-8 items-center justify-center
                  rounded-full border-2 transition-all
                  ${
                    completed
                      ? "border-[#27845A] bg-[#27845A] text-white"
                      : active
                      ? "border-[#27845A] bg-[#DDEFE4] text-[#27845A] dark:bg-emerald-500/20 dark:text-emerald-400"
                      : "border-slate-300 bg-white text-slate-400 dark:border-slate-700 dark:bg-slate-900"
                  }
                `}
              >
                {completed ? (
                  <Check size={16} />
                ) : (
                  <span className="text-xs font-bold">
                    {index + 1}
                  </span>
                )}
              </div>

              <span
                className={`
                  hidden text-center text-xs font-medium sm:block
                  ${
                    active || completed
                      ? "text-[#27845A] dark:text-emerald-400"
                      : "text-slate-400 dark:text-slate-500"
                  }
                `}
              >
                {step}
              </span>

            </div>
          );
        })}
      </div>

    </section>
  );
}

export default AssessmentProgress;
