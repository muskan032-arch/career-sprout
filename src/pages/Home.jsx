
import { Link } from "react-router-dom";
import { ArrowRight, ClipboardCheck, Sparkles } from "lucide-react";

import HeroSection from "../components/home/HeroSection";
import CareerCategoriesSection from "../components/home/CareerCategoriesSection";
import PopularCareers from "../components/home/PopularCareers";
import CareerSproutAI from "../components/home/CareerSproutAI";
import RoadmapSection from "../components/home/RoadmapSection";
import FinalCTASection from "../components/home/FinalCTASection";

function Home() {
  return (
    <main>
      <HeroSection />

      {/* Career Discovery and Guidance */}
      <section className="bg-[#FAFAF5] px-5 py-9 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-7xl">

          {/* Section Introduction */}
          <div className="mb-7 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#27845A]">
              Your Career Journey Starts Here
            </span>

            <h2 className="mt-2 text-2xl font-bold text-[#192B3F] sm:text-3xl">
              Discover. Explore. Grow.
            </h2>

            <p className="mx-auto mt-2 max-w-xl text-sm text-gray-600">
              Discover career possibilities and get guidance to plan
              your next step.
            </p>
          </div>

          {/* Career Assessment */}
          <div className="mb-6 overflow-hidden rounded-2xl border border-[#DDEFE4] bg-white shadow-sm">
            <div className="grid items-center gap-5 p-5 sm:p-7 md:grid-cols-[1fr_auto]">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DDEFE4] text-[#27845A]">
                  <ClipboardCheck size={24} />
                </div>

                <div>
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-[#192B3F] sm:text-xl">
                      Career Discovery Assessment
                    </h3>

                    <span className="rounded-full bg-[#DDEFE4] px-2.5 py-1 text-[11px] font-semibold text-[#27845A]">
                      Find Your Best Fit
                    </span>
                  </div>

                  <p className="max-w-2xl text-sm leading-6 text-gray-600">
                    Explore careers that align with your interests,
                    skills, strengths, and preferences.
                  </p>
                </div>
              </div>

              <Link
                to="/assessment"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#27845A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1f6b48]"
              >
                Take Assessment
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          {/* AI Career Mentor */}
          <div
            id="ai-mentor"
            className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#192B3F] via-[#20354A] to-[#342C65] p-5 sm:p-7"
          >
            <div className="mb-5 text-center">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#C9C2FF]">
                <Sparkles size={14} />
                Your Personal AI Career Guide
              </div>

              <h2 className="text-xl font-bold text-white sm:text-2xl">
                Meet CareerSprout AI
              </h2>

              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-300">
                Get help with career choices, skills, learning paths,
                resumes, and interview preparation.
              </p>
            </div>

            <CareerSproutAI />
          </div>
        </div>
      </section>

      <CareerCategoriesSection />

      <PopularCareers />

      <RoadmapSection />

      <FinalCTASection />
    </main>
  );
}

export default Home;
