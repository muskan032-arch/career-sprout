
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sprout,
  Compass,
  Brain,
  BookOpen,
  BriefcaseBusiness,
  Code2,
  Palette,
  HeartPulse,
  ChartNoAxesCombined,
  Target,
  Sparkles,
  MessageCircle,
  ShieldCheck,
  GraduationCap,
  Search,
  Menu,
  X,
} from "lucide-react";

const COLORS = {
  green: "#27845A",
  navy: "#192B3F",
  sage: "#DDEFE4",
  violet: "#6D5CE8",
  warmWhite: "#FAFAF5",
};

const categories = [
  {
    title: "Technology",
    description: "Build the future with code and innovation.",
    icon: Code2,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Design",
    description: "Turn ideas into beautiful experiences.",
    icon: Palette,
    color: "bg-violet-100 text-violet-700",
  },
  {
    title: "Business",
    description: "Lead, manage, and create impact.",
    icon: ChartNoAxesCombined,
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "Healthcare",
    description: "Make a difference in people's lives.",
    icon: HeartPulse,
    color: "bg-rose-100 text-rose-700",
  },
];

const roadmapSteps = [
  {
    number: "01",
    title: "Foundation",
    description: "Learn the basics and build fundamentals.",
    icon: BookOpen,
    color: "bg-blue-100 text-blue-700",
  },
  {
    number: "02",
    title: "Core Skills",
    description: "Develop essential skills for your career.",
    icon: Target,
    color: "bg-violet-100 text-violet-700",
  },
  {
    number: "03",
    title: "Projects",
    description: "Gain hands-on experience.",
    icon: Code2,
    color: "bg-amber-100 text-amber-700",
  },
  {
    number: "04",
    title: "Portfolio",
    description: "Showcase your work and achievements.",
    icon: BriefcaseBusiness,
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    number: "05",
    title: "Career Ready",
    description: "Prepare for internships and interviews.",
    icon: GraduationCap,
    color: "bg-pink-100 text-pink-700",
  },
];

const benefits = [
  {
    title: "Student Focused",
    description: "Guidance designed around student needs and goals.",
    icon: GraduationCap,
  },
  {
    title: "Easy to Explore",
    description: "Clear explanations without unnecessary complexity.",
    icon: Compass,
  },
  {
    title: "Practical Learning",
    description: "Understand skills, projects, and career preparation.",
    icon: ShieldCheck,
  },
  {
    title: "Growth Mindset",
    description: "Take small steps and keep moving forward.",
    icon: Sprout,
  },
];

const interestOptions = [
  {
    value: "technology",
    label: "Technology and coding",
    career: "Frontend Developer",
    description:
      "Explore HTML, CSS, JavaScript, React, and practical website projects.",
  },
  {
    value: "data",
    label: "Data and problem-solving",
    career: "Data Analyst",
    description:
      "Start with spreadsheets, SQL, statistics, and data visualization.",
  },
  {
    value: "design",
    label: "Creativity and design",
    career: "UI/UX Designer",
    description:
      "Explore design fundamentals, user research, wireframes, and Figma.",
  },
  {
    value: "business",
    label: "Business and leadership",
    career: "Business Analyst",
    description:
      "Develop communication, analytical thinking, and business problem-solving skills.",
  },
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p
        className={`mb-3 text-sm font-bold uppercase tracking-[0.16em] ${
          light ? "text-emerald-300" : "text-[#27845A]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-[#192B3F]"
        }`}
      >
        {title}
      </h2>
      <p
        className={`mt-4 text-base leading-7 ${
          light ? "text-slate-300" : "text-slate-600"
        }`}
      >
        {description}
      </p>
    </div>
  );
}

function CareerSproutAI() {
  const [interest, setInterest] = useState("technology");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const selectedCareer =
    interestOptions.find((item) => item.value === interest) ||
    interestOptions[0];

  const suggestions = [
    "How do I start?",
    "Which skills should I learn?",
    "How do I prepare for interviews?",
  ];

  function handleQuestionSubmit(event) {
    event.preventDefault();

    const text = question.trim().toLowerCase();

    if (!text) return;

    if (text.includes("resume") || text.includes("interview")) {
      setAnswer(
        "Start with a clear resume, highlight your skills and projects, and practise common interview questions. You can build confidence gradually."
      );
    } else if (
      text.includes("skill") ||
      text.includes("learn") ||
      text.includes("start") ||
      text.includes("beginner")
    ) {
      setAnswer(
        "Choose a career that interests you, learn its fundamentals, practise through a small project, and review the skills required for entry-level roles."
      );
    } else if (text.includes("career") || text.includes("choose")) {
      setAnswer(
        "Compare careers based on your interests, preferred work, learning goals, and the skills each role requires. Explore a few options before deciding."
      );
    } else {
      setAnswer(
        "A useful first step is to explore your interests, understand the skills required for a role, and try a beginner-friendly project. You can ask about careers, skills, learning, or interviews."
      );
    }

    setQuestion("");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Career recommendation demo */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-2xl bg-[#DDEFE4] p-3 text-[#27845A]">
            <Target size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#192B3F]">
              Explore Your Career Fit
            </h3>
            <p className="text-sm text-slate-500">
              Discover a starting point
            </p>
          </div>
        </div>

        <label
          htmlFor="career-interest"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          What interests you most?
        </label>

        <select
          id="career-interest"
          value={interest}
          onChange={(event) => setInterest(event.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#192B3F] outline-none focus:border-[#27845A] focus:ring-2 focus:ring-emerald-100"
        >
          {interestOptions.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>

        <div className="mt-5 rounded-2xl bg-[#F0F7F1] p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#27845A]">
            Suggested career to explore
          </p>
          <h4 className="mt-2 text-xl font-extrabold text-[#192B3F]">
            {selectedCareer.career}
          </h4>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {selectedCareer.description}
          </p>
        </div>

        <p className="mt-4 text-xs leading-5 text-slate-500">
          This is an interactive sample based on your selection, not a live AI
          assessment. A complete recommendation system can consider your
          education, skills, interests, and goals.
        </p>

        <Link
          to="/careers"
          className="mt-5 inline-flex items-center gap-2 font-bold text-[#27845A] hover:gap-3"
        >
          Explore careers <ArrowRight size={17} />
        </Link>
      </div>

      {/* Chatbot demo */}
      <div className="flex flex-col rounded-3xl border border-white/15 bg-white/[0.07] p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-2xl bg-[#6D5CE8] p-3 text-white">
            <Brain size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">
              AI Career Mentor
            </h3>
            <p className="text-sm text-slate-300">
              Career guidance for beginners
            </p>
          </div>
        </div>

        <div
          aria-live="polite"
          className="min-h-32 rounded-2xl bg-white p-4 text-sm leading-6 text-slate-700"
        >
          {answer ||
            "Hi! Welcome to CareerSprout. What would you like to know about your career journey?"}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {suggestions.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setQuestion(item)}
              className="rounded-full border border-white/25 px-3 py-2 text-xs text-slate-100 transition hover:border-white hover:bg-white/10"
            >
              {item}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleQuestionSubmit}
          className="mt-4 flex gap-2"
        >
          <input
            aria-label="Ask a career question"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask a career question..."
            className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-4 py-3 text-sm text-[#192B3F] outline-none focus:ring-2 focus:ring-violet-300"
          />
          <button
            type="submit"
            aria-label="Send question"
            className="rounded-xl bg-[#6D5CE8] px-4 text-white transition hover:bg-violet-500"
          >
            <ArrowRight size={19} />
          </button>
        </form>

        <p className="mt-3 text-xs leading-5 text-slate-300">
          Interactive demo with sample responses. Connect an AI service to
          enable real AI conversations.
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#FAFAF5]">
      {/* 1. Hero */}
      <section className="relative bg-gradient-to-br from-[#F7FBF7] via-[#FAFAF5] to-[#EDF4FF] px-6 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-medium text-[#27845A] shadow-sm">
              <Sprout size={17} />
              Your future. Your guidance.
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#192B3F] sm:text-6xl">
              Explore. Learn.
              <span className="text-[#27845A]"> Grow.</span>
              <span className="mt-1 block">
                Build Your <span className="text-[#6D5CE8]">Dream Career.</span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              CareerSprout helps students discover career options, understand
              required skills, and plan their next steps — all in one place.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/careers"
                className="inline-flex items-center gap-2 rounded-xl bg-[#27845A] px-6 py-3.5 font-bold text-white shadow-lg shadow-emerald-900/10 transition hover:-translate-y-0.5 hover:bg-[#206C49]"
              >
                Explore Careers <ArrowRight size={18} />
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-xl border border-[#27845A]/40 bg-white px-6 py-3.5 font-bold text-[#27845A] transition hover:bg-[#DDEFE4]"
              >
                <Compass size={17} /> How It Works
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-4">
              {[
                { icon: Compass, label: "Discover career paths" },
                { icon: Target, label: "Explore recommendations" },
                { icon: BookOpen, label: "Build skills and roadmaps" },
                { icon: BriefcaseBusiness, label: "Prepare for opportunities" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-start gap-2">
                  <div className="rounded-full bg-[#DDEFE4] p-2 text-[#27845A]">
                    <Icon size={16} />
                  </div>
                  <p className="pt-1 text-xs font-medium leading-5 text-slate-600">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero illustration made from UI elements */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-10 rounded-full bg-[#DDEFE4] blur-3xl" />

            <div className="relative rounded-[2rem] border border-white bg-white/80 p-5 shadow-2xl shadow-slate-300/30 backdrop-blur-sm sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#27845A]">
                    Your career journey
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-[#192B3F]">
                    Every great career starts somewhere.
                  </h2>
                </div>
                <div className="rounded-2xl bg-[#DDEFE4] p-3 text-[#27845A]">
                  <Sprout size={27} />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#F0F7F1] p-4">
                  <div className="mb-4 inline-flex rounded-xl bg-white p-3 text-[#27845A] shadow-sm">
                    <Search size={22} />
                  </div>
                  <h3 className="font-bold text-[#192B3F]">
                    Discover careers
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Explore paths that interest you.
                  </p>
                </div>

                <div className="rounded-2xl bg-violet-50 p-4">
                  <div className="mb-4 inline-flex rounded-xl bg-white p-3 text-[#6D5CE8] shadow-sm">
                    <Brain size={22} />
                  </div>
                  <h3 className="font-bold text-[#192B3F]">
                    AI guidance
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Discover possible next steps.
                  </p>
                </div>

                <div className="rounded-2xl bg-blue-50 p-4">
                  <div className="mb-4 inline-flex rounded-xl bg-white p-3 text-blue-700 shadow-sm">
                    <BookOpen size={22} />
                  </div>
                  <h3 className="font-bold text-[#192B3F]">
                    Learn skills
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Understand what to learn next.
                  </p>
                </div>

                <div className="rounded-2xl bg-amber-50 p-4">
                  <div className="mb-4 inline-flex rounded-xl bg-white p-3 text-amber-700 shadow-sm">
                    <BriefcaseBusiness size={22} />
                  </div>
                  <h3 className="font-bold text-[#192B3F]">
                    Get prepared
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Work toward career readiness.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#192B3F] p-4 text-white">
                <div className="rounded-xl bg-white/10 p-3 text-emerald-300">
                  <Sprout size={24} />
                </div>
                <div className="flex-1">
                  <p className="font-bold">Your growth starts here.</p>
                  <p className="mt-1 text-xs text-slate-300">
                    Explore at your own pace, one step at a time.
                  </p>
                </div>
                <ArrowRight size={20} className="text-emerald-300" />
              </div>
            </div>

            <div className="absolute -right-3 top-16 hidden items-center gap-2 rounded-xl border border-white bg-white px-4 py-3 text-sm font-semibold text-[#192B3F] shadow-lg sm:flex">
              <Sparkles size={17} className="text-[#6D5CE8]" />
              Your goals matter
            </div>
          </div>
        </div>
      </section>

      {/* 2. Career categories */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.6fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Explore career options"
                title="Find the Right Career for You"
                description="You don't need to know everything today. Start by exploring different fields, what people do in them, and the opportunities they offer."
              />

              <Link
                to="/careers"
                className="inline-flex items-center gap-2 rounded-xl bg-[#27845A] px-5 py-3 font-bold text-white transition hover:bg-[#206C49]"
              >
                View All Careers <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {categories.map(({ title, description, icon: Icon, color }) => (
                <Link
                  key={title}
                  to="/careers"
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
                >
                  <div
                    className={`mb-5 inline-flex rounded-2xl p-3 ${color}`}
                  >
                    <Icon size={24} />
                  </div>
                  <h3 className="font-bold text-[#192B3F]">{title}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-5 text-slate-600">
                    {description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#27845A]">
                    View Careers
                    <ArrowRight
                      size={15}
                      className="transition group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. AI guidance */}
      <section
        id="ai-mentor"
        className="bg-gradient-to-br from-[#192B3F] via-[#20354A] to-[#342C65] px-6 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.4fr] lg:items-start">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-emerald-200">
                <Sparkles size={16} />
                AI-powered career guidance
              </div>

              <SectionHeading
                eyebrow="A smarter way to explore"
                title="Your AI Career Mentor"
                description="CareerSprout is being developed to bring career exploration, AI-assisted recommendations, and personalized learning guidance together in one place."
                light
              />

              <div className="mb-7 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  {
                    icon: MessageCircle,
                    title: "AI Chatbot",
                    text: "Ask beginner-friendly career questions.",
                  },
                  {
                    icon: Target,
                    title: "Smart Recommendations",
                    text: "Explore roles based on your interests.",
                  },
                  {
                    icon: BookOpen,
                    title: "Personalized Roadmaps",
                    text: "Plan skills, projects, and milestones.",
                  },
                ].map(({ icon: Icon, title, text }) => (
                  <div
                    key={title}
                    className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/5 p-4"
                  >
                    <div className="rounded-xl bg-[#6D5CE8] p-2.5 text-white">
                      <Icon size={19} />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{title}</h3>
                      <p className="mt-1 text-sm leading-5 text-slate-300">
                        {text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="#try-ai"
                className="inline-flex items-center gap-2 rounded-xl bg-[#6D5CE8] px-5 py-3 font-bold text-white transition hover:bg-violet-500"
              >
                Try the AI Demo <ArrowRight size={17} />
              </a>

              <p className="mt-4 text-xs leading-5 text-slate-400">
                AI service integration is required for live chatbot responses
                and personalized AI-generated recommendations.
              </p>
            </div>

            <div id="try-ai">
              <CareerSproutAI />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Roadmap */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.5fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Your growth path"
                title="Follow a Clear Learning Roadmap"
                description="Move from beginner to career-ready with structured learning stages, practical projects, and steady progress."
              />

              <Link
                to="/careers"
                className="inline-flex items-center gap-2 rounded-xl bg-[#27845A] px-5 py-3 font-bold text-white transition hover:bg-[#206C49]"
              >
                Explore Career Paths <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {roadmapSteps.map(
                ({ number, title, description, icon: Icon, color }) => (
                  <div key={number} className="relative">
                    <div className="mb-4 inline-flex rounded-2xl border border-white bg-white p-3 shadow-md">
                      <span className={`rounded-xl p-2 ${color}`}>
                        <Icon size={24} />
                      </span>
                    </div>
                    <p className="text-xs font-extrabold tracking-wider text-[#27845A]">
                      STEP {number}
                    </p>
                    <h3 className="mt-2 font-bold text-[#192B3F]">{title}</h3>
                    <p className="mt-2 text-sm leading-5 text-slate-600">
                      {description}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-emerald-100 bg-[#F0F7F1] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-white p-3 text-[#27845A]">
                <Sprout size={23} />
              </div>
              <div>
                <h3 className="font-bold text-[#192B3F]">
                  Every expert starts as a beginner.
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  The best roadmap is one that fits your chosen career and
                  current skill level.
                </p>
              </div>
            </div>
            <Link
              to="/careers"
              className="mt-4 inline-flex shrink-0 items-center gap-2 font-bold text-[#27845A] sm:mt-0"
            >
              Find your direction <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Why CareerSprout */}
      <section className="bg-[#F0F7F1] px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.5fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Why CareerSprout?"
              title="Built for Students, Backed by Purpose"
              description="Career choices can feel overwhelming when you don't know where to begin. CareerSprout aims to make exploring options, learning skills, and planning your next steps easier."
            />
            <Link
              to="/careers"
              className="inline-flex items-center gap-2 rounded-xl bg-[#27845A] px-5 py-3 font-bold text-white transition hover:bg-[#206C49]"
            >
              Start Exploring <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {benefits.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-emerald-100 bg-white p-5"
              >
                <div className="mb-4 inline-flex rounded-2xl bg-[#DDEFE4] p-3 text-[#27845A]">
                  <Icon size={23} />
                </div>
                <h3 className="font-bold text-[#192B3F]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Getting started */}
      <section id="how-it-works" className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <SectionHeading
              eyebrow="A simple place to begin"
              title="Your Next Step Starts Here"
              description="You don't need a perfect plan. Use CareerSprout to explore possibilities and build your direction one step at a time."
            />
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Explore your options",
                description:
                  "Browse career fields and understand what different roles involve.",
                icon: Search,
              },
              {
                number: "02",
                title: "Understand your path",
                description:
                  "Review relevant skills, learning priorities, and possible next steps.",
                icon: Target,
              },
              {
                number: "03",
                title: "Keep growing",
                description:
                  "Build projects, practise what you learn, and prepare for opportunities.",
                icon: Sprout,
              },
            ].map(({ number, title, description, icon: Icon }) => (
              <div
                key={number}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-emerald-300 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-2xl bg-[#DDEFE4] p-3 text-[#27845A]">
                    <Icon size={24} />
                  </div>
                  <span className="text-3xl font-extrabold text-emerald-100">
                    {number}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#192B3F]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Final call to action */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#192B3F] px-6 py-12 sm:px-12 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-5 inline-flex rounded-2xl bg-white/10 p-4 text-emerald-300">
              <Sprout size={31} />
            </div>

            <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Your future doesn't need to be figured out all at once.
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">
              Start exploring, discover what you can learn, and take your next
              step with CareerSprout.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/careers"
                className="inline-flex items-center gap-2 rounded-xl bg-[#27845A] px-6 py-3.5 font-bold text-white transition hover:bg-[#206C49]"
              >
                Explore Careers <ArrowRight size={18} />
              </Link>

              <a
                href="#ai-mentor"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
              >
                <Brain size={18} /> Meet Your AI Mentor
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
