import { ArrowRight, Sparkles } from "lucide-react";

import Button from "../common/Button";

function FinalCTASection() {
  return (
    <section className="relative overflow-hidden bg-indigo-600 py-24 transition-colors duration-300 md:py-28 lg:py-32 dark:bg-indigo-950">

      {/* Background Decorations */}
      <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />


      <div className="relative mx-auto max-w-4xl px-6 text-center text-white">

        {/* Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-lg backdrop-blur-sm">
          <Sparkles size={28} />
        </div>


        {/* Heading */}
        <h2 className="mt-8 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
          Your Future Starts
          <span className="block text-amber-300">
            With One Step.
          </span>
        </h2>


        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-indigo-100 md:text-xl dark:text-indigo-200">
          Discover your direction, build your skills, and start
          growing toward the career you want. Your journey can
          begin today.
        </p>


        {/* Buttons */}
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

          {/* Primary CTA */}
          <Button
            to="/assessment"
            className="bg-amber-400 px-7 py-3.5 text-slate-900 shadow-lg shadow-slate-900/20 hover:bg-amber-300"
          >
            Discover Your Career

            <ArrowRight
              size={18}
              className="ml-2"
            />
          </Button>


          {/* Secondary CTA */}
          <Button
            to="/careers"
            className="border border-white/30 bg-white/10 px-7 py-3.5 text-white hover:bg-white/20"
          >
            Explore Careers
          </Button>

        </div>


        {/* Small Bottom Text */}
        <p className="mt-8 text-sm text-indigo-200">
          No complicated process. Just take the first step.
        </p>

      </div>

    </section>
  );
}

export default FinalCTASection;