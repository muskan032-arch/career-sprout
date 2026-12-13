
import {
  Sprout,
  Target,
  Eye,
  Compass,
  BookOpen,
  MessageCircle,
  ClipboardCheck,
  TrendingUp,
  ArrowRight,
  Wrench,
  Rocket,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: ClipboardCheck,
    title: "Career Assessment",
    description: "Find career options matching your interests, skills, and goals.",
  },
  {
    icon: Compass,
    title: "Career Exploration",
    description: "Explore professions, requirements, and career possibilities.",
  },
  {
    icon: TrendingUp,
    title: "Learning Roadmaps",
    description: "Follow structured steps to develop career-ready skills.",
  },
  {
    icon: MessageCircle,
    title: "AI Career Mentor",
    description: "Get guidance on careers, learning paths, and preparation.",
  },
  {
    icon: BookOpen,
    title: "Learning Resources",
    description: "Discover useful learning platforms, tools, and resources.",
  },
];

const benefits = [
  {
    icon: Compass,
    title: "Clear Direction",
    description: "Understand your options before choosing a career path.",
  },
  {
    icon: Target,
    title: "Personalized Guidance",
    description: "Connect your interests and skills with suitable careers.",
  },
  {
    icon: Sprout,
    title: "Skill Growth",
    description: "Focus on the skills that matter for your career.",
  },
  {
    icon: Wrench,
    title: "Practical Projects",
    description: "Turn what you learn into practical experience.",
  },
  {
    icon: TrendingUp,
    title: "Progress Tracking",
    description: "Keep track of your skills, projects, and growth.",
  },
  {
    icon: Rocket,
    title: "Career Preparation",
    description: "Prepare your portfolio, resume, and interviews.",
  },
];

const journeySteps = [
  {
    number: "01",
    icon: Compass,
    title: "Discover",
    description: "Explore career fields and available options.",
  },
  {
    number: "02",
    icon: Target,
    title: "Assess",
    description: "Understand your interests, strengths, and skills.",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Learn",
    description: "Identify the skills your career path requires.",
  },
  {
    number: "04",
    icon: Code2,
    title: "Build",
    description: "Create projects and gain practical experience.",
  },
  {
    number: "05",
    icon: BriefcaseBusiness,
    title: "Prepare",
    description: "Build your portfolio and prepare for opportunities.",
  },
];

function About() {
  return (
    <main className="min-h-screen bg-[#FAFAF5] dark:bg-slate-950">

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#192B3F] via-[#234C45] to-[#27845A] px-5 py-9 text-white md:py-11">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
            <Sprout size={23} />
          </div>

          <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-green-200">
            About CareerSprout
          </p>

          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Find Your Career.
            <span className="block text-green-200">
              Build Your Future.
            </span>
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/80">
            A student-focused platform making career exploration easier,
            more accessible, and more structured.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="mx-auto grid max-w-6xl items-center gap-5 px-5 py-7 md:grid-cols-2 md:py-9">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#27845A]">
            Our Story
          </span>

          <h2 className="mt-1.5 text-2xl font-bold leading-tight text-[#192B3F] dark:text-white md:text-3xl">
            Helping students make informed career decisions.
          </h2>

          <p className="mt-2 text-sm leading-5 text-slate-600 dark:text-slate-400">
            Choosing a career can be confusing. Students often need clarity
            about career options, required skills, and educational pathways.
          </p>

          <p className="mt-2 text-sm leading-5 text-slate-600 dark:text-slate-400">
            CareerSprout brings career assessment, information, roadmaps,
            learning resources, and AI-assisted guidance together.
          </p>
        </div>

        <div className="rounded-2xl bg-[#DDEFE4] p-5 dark:bg-slate-900 md:p-6">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#27845A] dark:bg-slate-800">
            <Sprout size={23} />
          </div>

          <h3 className="text-lg font-bold text-[#192B3F] dark:text-white">
            Growth begins with the right direction.
          </h3>

          <p className="mt-2 text-sm leading-5 text-slate-700 dark:text-slate-300">
            We help students discover possibilities, identify opportunities
            for growth, and take practical steps towards their future.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-white px-5 py-6 dark:bg-slate-900">
        <div className="mx-auto grid max-w-6xl gap-3 md:grid-cols-2">
          <article className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
            <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-[#DDEFE4] text-[#27845A]">
              <Target size={20} />
            </div>

            <h3 className="text-base font-bold text-[#192B3F] dark:text-white">
              Our Mission
            </h3>

            <p className="mt-1.5 text-sm leading-5 text-slate-600 dark:text-slate-400">
              Make career guidance and learning resources accessible,
              helping students explore paths and understand how to pursue them.
            </p>
          </article>

          <article className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
            <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-[#6D5CE8]">
              <Eye size={20} />
            </div>

            <h3 className="text-base font-bold text-[#192B3F] dark:text-white">
              Our Vision
            </h3>

            <p className="mt-1.5 text-sm leading-5 text-slate-600 dark:text-slate-400">
              Build a confident generation of learners who make informed
              career decisions and continuously develop their skills.
            </p>
          </article>
        </div>
      </section>

      {/* Why CareerSprout */}
      <section className="mx-auto max-w-6xl px-5 py-7 md:py-9">
        <div className="mb-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#27845A]">
            Why CareerSprout
          </span>

          <h2 className="mt-1.5 text-2xl font-bold text-[#192B3F] dark:text-white md:text-3xl">
            Everything you need in one career journey.
          </h2>

          <p className="mt-1.5 max-w-2xl text-sm leading-5 text-slate-600 dark:text-slate-400">
            Bring career discovery, skill development, projects, and
            preparation together in one place.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#DDEFE4] text-[#27845A] transition-transform group-hover:scale-105 dark:bg-emerald-500/10">
                  <Icon size={20} />
                </div>

                <h3 className="mt-2.5 text-base font-bold text-[#192B3F] dark:text-white">
                  {benefit.title}
                </h3>

                <p className="mt-1.5 text-sm leading-5 text-slate-600 dark:text-slate-400">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Career Journey */}
      <section className="bg-white px-5 py-7 dark:bg-slate-900 md:py-9">
        <div className="mx-auto max-w-6xl">
          <div className="mb-5 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#27845A]">
              Your Career Journey
            </span>

            <h2 className="mt-1.5 text-2xl font-bold text-[#192B3F] dark:text-white md:text-3xl">
              From confused to career-ready.
            </h2>

            <p className="mx-auto mt-1.5 max-w-xl text-sm leading-5 text-slate-600 dark:text-slate-400">
              You don't need to figure everything out at once.
              Take one step at a time.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {journeySteps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="rounded-xl border border-slate-200 bg-[#FAFAF5] p-3.5 text-center dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg bg-[#DDEFE4] text-[#27845A] dark:bg-emerald-500/10">
                    <Icon size={20} />
                  </div>

                  <p className="mt-2 text-[10px] font-bold tracking-widest text-[#27845A]">
                    STEP {step.number}
                  </p>

                  <h3 className="mt-1 text-sm font-bold text-[#192B3F] dark:text-white">
                    {step.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-5 text-slate-600 dark:text-slate-400">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-4 text-center">
            <Link
              to="/assessment"
              className="inline-flex items-center gap-2 rounded-lg bg-[#27845A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1f6b48]"
            >
              Start Your Journey
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="mx-auto max-w-6xl px-5 py-7 md:py-9">
        <div className="mb-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#27845A]">
            Explore CareerSprout
          </span>

          <h2 className="mt-1.5 text-2xl font-bold text-[#192B3F] dark:text-white md:text-3xl">
            Tools to support your career growth.
          </h2>

          <p className="mt-1.5 max-w-2xl text-sm leading-5 text-slate-600 dark:text-slate-400">
            Discover, learn, plan, and prepare with CareerSprout.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-lg bg-[#DDEFE4] text-[#27845A]">
                  <Icon size={20} />
                </div>

                <h3 className="text-base font-bold text-[#192B3F] dark:text-white">
                  {feature.title}
                </h3>

                <p className="mt-1.5 text-sm leading-5 text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-7">
        <div className="mx-auto max-w-6xl rounded-2xl bg-gradient-to-r from-[#192B3F] to-[#27845A] px-5 py-7 text-center text-white md:px-10 md:py-8">
          <h2 className="text-xl font-bold md:text-2xl">
            Your future starts with exploration.
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-5 text-white/80">
            Discover career possibilities, understand your strengths,
            and take your next step with CareerSprout.
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            <Link
              to="/assessment"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#192B3F] transition hover:bg-green-50"
            >
              Take Assessment
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/careers"
              className="rounded-lg border border-white/40 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Explore Careers
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
