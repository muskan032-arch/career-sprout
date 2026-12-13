
import { Check, Info } from "lucide-react";

function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswer,
}) {
  if (!question) return null;

  const isMultiple = question.type === "multiple";

  const isSelected = (option) => {
    if (isMultiple) {
      return Array.isArray(selectedAnswer) &&
        selectedAnswer.includes(option.value);
    }

    return selectedAnswer === option.value;
  };

  const handleSelection = (value) => {
    if (isMultiple) {
      const currentAnswers = Array.isArray(selectedAnswer)
        ? selectedAnswer
        : [];

      const updatedAnswers = currentAnswers.includes(value)
        ? currentAnswers.filter((answer) => answer !== value)
        : [...currentAnswers, value];

      onAnswer(updatedAnswers);
    } else {
      onAnswer(value);
    }
  };

  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-6 sm:px-8">

      {/* Question card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-9">

        {/* Question number */}
        <div className="mb-5 flex items-center justify-between">
          <span className="rounded-full bg-[#DDEFE4] px-3 py-1.5 text-xs font-bold text-[#27845A] dark:bg-emerald-500/10 dark:text-emerald-400">
            QUESTION {questionNumber} OF {totalQuestions}
          </span>

          <span className="text-xs font-medium text-slate-400">
            {isMultiple ? "Select all that apply" : "Select one option"}
          </span>
        </div>

        {/* Question title */}
        <h2 className="text-xl font-bold leading-snug text-[#192B3F] dark:text-white sm:text-2xl">
          {question.title}
        </h2>

        {/* Description */}
        {question.description && (
          <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
            {question.description}
          </p>
        )}

        {/* Helper text */}
        {isMultiple && (
          <div className="mt-5 flex items-start gap-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
            <Info size={17} className="mt-0.5 shrink-0 text-[#27845A]" />

            <p className="text-xs leading-5 text-slate-600 dark:text-slate-300">
              You can select multiple options that describe you.
            </p>
          </div>
        )}

        {/* Answer options */}
        <div className="mt-7 space-y-3">

          {question.options?.map((option) => {
            const selected = isSelected(option);

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelection(option.value)}
                aria-pressed={selected}
                className={`
                  group flex w-full items-center gap-4
                  rounded-2xl border p-4 text-left
                  transition-all duration-200

                  ${
                    selected
                      ? "border-[#27845A] bg-[#DDEFE4]/60 dark:border-emerald-500 dark:bg-emerald-500/10"
                      : "border-slate-200 bg-white hover:border-[#27845A]/50 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-emerald-500/50 dark:hover:bg-slate-800"
                  }
                `}
              >

                {/* Selection indicator */}
                <span
                  className={`
                    flex h-6 w-6 shrink-0 items-center justify-center
                    border-2 transition-all
                    ${
                      isMultiple ? "rounded-md" : "rounded-full"
                    }
                    ${
                      selected
                        ? "border-[#27845A] bg-[#27845A] text-white"
                        : "border-slate-300 text-transparent dark:border-slate-600"
                    }
                  `}
                >
                  {selected && <Check size={15} />}
                </span>

                {/* Option content */}
                <span className="min-w-0 flex-1">

                  <span className="block text-sm font-semibold text-[#192B3F] dark:text-white">
                    {option.label}
                  </span>

                  {option.description && (
                    <span className="mt-1 block text-xs leading-5 text-slate-500 dark:text-slate-400">
                      {option.description}
                    </span>
                  )}

                </span>

                {/* Selected label */}
                {selected && (
                  <span className="text-xs font-semibold text-[#27845A] dark:text-emerald-400">
                    Selected
                  </span>
                )}

              </button>
            );
          })}

        </div>

        {/* Optional note */}
        {question.note && (
          <p className="mt-6 text-xs leading-5 text-slate-400">
            {question.note}
          </p>
        )}

      </div>
    </section>
  );
}

export default QuestionCard;
