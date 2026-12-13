
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

function AssessmentNavigation({
  currentStep,
  totalSteps,
  onPrevious,
  onNext,
  canContinue = true,
  isSubmitting = false,
}) {
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  return (
    <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-5 pb-10 sm:px-8">

      {/* Previous button */}
      <button
        type="button"
        onClick={onPrevious}
        disabled={isFirstStep || isSubmitting}
        className="
          inline-flex items-center justify-center gap-2
          rounded-xl border border-slate-200
          bg-white px-5 py-3
          text-sm font-semibold text-slate-700
          transition-all duration-200
          hover:border-[#27845A] hover:text-[#27845A]
          disabled:cursor-not-allowed disabled:opacity-40
          dark:border-slate-700 dark:bg-slate-900
          dark:text-slate-200 dark:hover:border-emerald-500
          dark:hover:text-emerald-400
        "
      >
        <ArrowLeft size={17} />
        <span>Previous</span>
      </button>

      {/* Next / Finish button */}
      <button
        type="button"
        onClick={onNext}
        disabled={!canContinue || isSubmitting}
        className="
          inline-flex items-center justify-center gap-2
          rounded-xl bg-[#27845A] px-6 py-3
          text-sm font-semibold text-white
          shadow-sm transition-all duration-200
          hover:bg-[#206F4B] hover:shadow-md
          disabled:cursor-not-allowed disabled:opacity-40
        "
      >
        <span>
          {isSubmitting
            ? "Processing..."
            : isLastStep
              ? "Complete Assessment"
              : "Next"}
        </span>

        {isLastStep ? (
          <CheckCircle2 size={18} />
        ) : (
          <ArrowRight size={18} />
        )}
      </button>

    </div>
  );
}

export default AssessmentNavigation;
