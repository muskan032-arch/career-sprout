
import { Link } from "react-router-dom";
import { ArrowRight, ClipboardCheck, Sparkles } from "lucide-react";

import HeroSection from "../components/home/HeroSection";
import CareerCategoriesSection from "../components/home/CareerCategoriesSection";
import JourneySection from "../components/home/JourneySection";
import PopularCareers from "../components/home/PopularCareers";
import CareerSproutAI from "../components/home/CareerSproutAI";
import RoadmapSection from "../components/home/RoadmapSection";
import WhyCareerSproutSection from "../components/home/WhyCareerSproutSection";
import FinalCTASection from "../components/home/FinalCTASection";

function Home() {
  return (
    <main>
      <HeroSection />

      {/* Main CareerSprout Features */}
      <section className="bg-[#FAFAF5] px-6 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-[#27845A]">
              Your Career Journey Starts Here
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[#192B3F] sm:text-4xl">
              Discover. Explore. Grow.
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              Find the right career direction and get personalized guidance
              to move confidently toward your future.
            </p>
          </div>

          {/* Assessment Highlight */}
          <div className="mb-8 overflow-hidden rounded-3xl border border-[#DDEFE4] bg-white shadow-sm">
            <div className="grid items-center gap-6 p-7 sm:p-10 md:grid-cols-[1fr_auto]">
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#DDEFE4] text-[#27845A]">
                  <ClipboardCheck size={28} />
                </div>

                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-bold text-[#192B3F] sm:text-2xl">
                      Career Discovery Assessment
                    </h3>
                    <span className="rounded-full bg-[#DDEFE4] px-3 py-1 text-xs font-semibold text-[#27845A]">
                      Find Your Best Fit
                    </span>
                  </div>

                  <p className="max-w-2xl leading-relaxed text-gray-600">
                    Answer a few questions about your interests, skills,
                    strengths, and preferences to discover careers that
                    match your profile.
                  </p>
                </div>
              </div>

              <Link
                to="/assessment"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#27845A] px-6 py-3.5 font-semibold text-white transition hover:bg-[#1f6b48]"
              >
                Take Assessment
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* AI Career Guidance */}
          <div
            id="ai-mentor"
            className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#192B3F] via-[#20354A] to-[#342C65] p-6 sm:p-10"
          >
            <div className="mb-8 text-center">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-[#C9C2FF]">
                <Sparkles size={16} />
                Your Personal AI Career Guide
              </div>

              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Meet CareerSprout AI
              </h2>

              <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-slate-300">
                Have questions about careers, skills, learning paths, or
                interviews? Start a conversation with your career mentor.
              </p>
            </div>

            <CareerSproutAI />
          </div>
        </div>
      </section>

      <CareerCategoriesSection />

      <JourneySection />

      <PopularCareers />

      <RoadmapSection />

      <WhyCareerSproutSection />

      <FinalCTASection />
    </main>
  );
}

export default Home;
