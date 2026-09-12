import { Link, useParams } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    Clock,
    BarChart3,
    CheckCircle2,
    Code2,
    BookOpen,
    FolderKanban,
    BriefcaseBusiness,
} from "lucide-react";

import { careers } from "../data/careers";


function CareerDetails() {
    const { slug } = useParams();

    // Find career based on URL slug
    const career = careers.find(
        (item) => item.slug === slug
    );


    // =========================
    // CAREER NOT FOUND
    // =========================

    if (!career) {
        return (
            <main className="min-h-screen bg-slate-50 px-6 py-24 dark:bg-slate-950">
                <div className="mx-auto max-w-2xl text-center">

                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                        Career Not Found
                    </h1>

                    <p className="mt-4 text-slate-600 dark:text-slate-400">
                        The career you are looking for does not exist.
                    </p>

                    <Link
                        to="/careers"
                        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                        <ArrowLeft size={18} />
                        Back to Careers
                    </Link>

                </div>
            </main>
        );
    }


    return (
        <main className="min-h-screen bg-slate-50 transition-colors duration-300 dark:bg-slate-950">

            {/* =========================
          HERO
      ========================== */}

            <section className="border-b border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-950">

                <div className="mx-auto max-w-7xl px-6">

                    {/* Back Button */}
                    <Link
                        to="/careers"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                    >
                        <ArrowLeft size={18} />
                        Back to Careers
                    </Link>


                    {/* Career Hero */}
                    <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">

                        <div className="max-w-3xl">

                            {/* Icon + Category */}
                            <div className="flex items-center gap-4">

                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-3xl dark:bg-indigo-500/10">
                                    {career.icon}
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                                        {career.category}
                                    </p>

                                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                        Career Path
                                    </p>
                                </div>

                            </div>


                            <h1 className="mt-7 text-4xl font-bold tracking-tight text-slate-950 dark:text-white md:text-5xl">
                                {career.title}
                            </h1>


                            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
                                {career.description}
                            </p>

                        </div>


                        {/* Career Info */}
                        <div className="grid grid-cols-2 gap-4 md:w-72">

                            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">

                                <Clock
                                    size={18}
                                    className="text-indigo-600 dark:text-indigo-400"
                                />

                                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                                    Learning Time
                                </p>

                                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                                    {career.duration}
                                </p>

                            </div>


                            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">

                                <BarChart3
                                    size={18}
                                    className="text-indigo-600 dark:text-indigo-400"
                                />

                                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                                    Level
                                </p>

                                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                                    {career.level}
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =========================
          CONTENT
      ========================== */}

            <section className="py-16 md:py-20">

                <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[1fr_320px]">

                    {/* LEFT CONTENT */}
                    <div className="space-y-8">

                        {/* About */}
                        <div className="rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900">

                            <div className="flex items-center gap-3">

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                                    <BriefcaseBusiness size={21} />
                                </div>

                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                                    About This Career
                                </h2>

                            </div>

                            <p className="mt-6 leading-7 text-slate-600 dark:text-slate-400">
                                {career.description}
                            </p>

                        </div>


                        {/* Skills */}
                        <div className="rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900">

                            <div className="flex items-center gap-3">

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
                                    <Code2 size={21} />
                                </div>

                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                                    Key Skills
                                </h2>

                            </div>

                            <div className="mt-6 grid gap-3 sm:grid-cols-2">

                                {career.skills.map((skill, index) => (
                                    <div
                                        key={skill}
                                        className="flex items-center gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800"
                                    >

                                        <CheckCircle2
                                            size={19}
                                            className="text-indigo-600 dark:text-indigo-400"
                                        />

                                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            {index + 1}. {skill}
                                        </span>

                                    </div>
                                ))}

                            </div>

                        </div>


                        {/* Learning Roadmap Preview */}
                        <div className="rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900">

                            <div className="flex items-center gap-3">

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
                                    <BookOpen size={21} />
                                </div>

                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                                    Your Learning Journey
                                </h2>

                            </div>

                            <div className="mt-7 space-y-4">

                                {career.skills.map((skill, index) => (
                                    <div
                                        key={skill}
                                        className="flex gap-4"
                                    >

                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                                            {index + 1}
                                        </div>

                                        <div>
                                            <h3 className="font-semibold text-slate-800 dark:text-white">
                                                Learn {skill}
                                            </h3>

                                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                                Build a strong understanding of {skill} and practice it through real examples.
                                            </p>
                                        </div>

                                    </div>
                                ))}

                            </div>

                        </div>

                    </div>


                    {/* RIGHT SIDEBAR */}
                    <aside className="space-y-6">

                        {/* Start Learning */}
                        <div className="rounded-3xl bg-indigo-600 p-7 text-white">

                            <BookOpen size={28} />

                            <h2 className="mt-5 text-xl font-bold">
                                Ready to Start?
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-indigo-100">
                                Follow a structured roadmap and start building the skills needed for this career.
                            </p>

                            <Link
                                to={`/careers/${career.slug}/roadmap`}
                                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50"
                            >
                                Start Roadmap
                                <ArrowRight size={18} />
                            </Link>

                        </div>


                        {/* Projects */}
                        <div className="rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900">

                            <FolderKanban
                                size={25}
                                className="text-indigo-600 dark:text-indigo-400"
                            />

                            <h2 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                                Build Projects
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                                Practice your skills by working on projects related to this career path.
                            </p>

                            <Link
                                to="/projects"
                                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
                            >
                                Explore Projects
                                <ArrowRight size={16} />
                            </Link>

                        </div>

                    </aside>

                </div>

            </section>

        </main>
    );
}

export default CareerDetails;