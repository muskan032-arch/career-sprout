
import { Sparkles, Clock3, Target } from "lucide-react";

function AssessmentHeader() {
  return (
    <section className="relative overflow-hidden bg-[#FAFAF5] px-5 py-14 transition-colors dark:bg-slate-950 sm:px-8 lg:py-20">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#DDEFE4] opacity-60 blur-3xl dark:bg-emerald-900/20" />

      <div className="relative mx-auto max-w-4xl text-center">

        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#27845A]/20 bg-[#DDEFE4]/60 px-4 py-2 text-sm font-semibold text-[#27845A] dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
          <Sparkles size={16} />
          Career Discovery Assessment
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#192B3F] dark:text-white sm:text-4xl lg:text-5xl">
          Discover a Career That
          <span className="block text-[#27845A]">
            Truly Fits You
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400 sm:text-lg">
          Understand your interests, identify your strengths, and
          explore career opportunities that align with your
          personality, skills, and future goals.
        </p>

        {/* Supporting information */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-5">

          <div className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Target size={18} className="text-[#27845A]" />
            Personalized career insights
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Clock3 size={18} className="text-[#27845A]" />
            Self-paced assessment
          </div>

        </div>

        {/* Encouragement */}
        <p className="mt-8 text-sm text-slate-500 dark:text-slate-500">
          There are no right or wrong answers. Just be honest
          about yourself.
        </p>

      </div>
    </section>
  );
}

export default AssessmentHeader;
