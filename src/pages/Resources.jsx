
import { useState } from "react";
import {
  BookOpen,
  Code2,
  BriefcaseBusiness,
  FileText,
  GraduationCap,
  Search,
  ExternalLink,
  Award,
  Lightbulb,
} from "lucide-react";

const resources = [
  {
    title: "Learn Programming",
    description:
      "Build your technical foundation with free programming tutorials and practical coding lessons.",
    category: "Technical Skills",
    icon: Code2,
    links: [
      { name: "freeCodeCamp", url: "https://www.freecodecamp.org/" },
      { name: "W3Schools", url: "https://www.w3schools.com/" },
      { name: "MDN Web Docs", url: "https://developer.mozilla.org/" },
      { name: "The Odin Project", url: "https://www.theodinproject.com/" },
    ],
  },
  {
    title: "Free Online Courses",
    description:
      "Explore courses from universities and learning platforms to develop new skills.",
    category: "Learning",
    icon: GraduationCap,
    links: [
      { name: "SWAYAM", url: "https://swayam.gov.in/" },
      { name: "NPTEL", url: "https://nptel.ac.in/" },
      { name: "Coursera", url: "https://www.coursera.org/" },
      { name: "Khan Academy", url: "https://www.khanacademy.org/" },
    ],
  },
  {
    title: "Resume & Portfolio",
    description:
      "Create a professional resume and portfolio that communicate your skills and projects.",
    category: "Career Preparation",
    icon: FileText,
    links: [
      { name: "Canva", url: "https://www.canva.com/resumes/" },
      { name: "GitHub", url: "https://github.com/" },
      { name: "Google Docs", url: "https://docs.google.com/" },
    ],
  },
  {
    title: "Interview Preparation",
    description:
      "Practice technical questions, improve problem-solving, and prepare for job interviews.",
    category: "Career Preparation",
    icon: BriefcaseBusiness,
    links: [
      { name: "HackerRank", url: "https://www.hackerrank.com/" },
      { name: "LeetCode", url: "https://leetcode.com/" },
      { name: "InterviewBit", url: "https://www.interviewbit.com/" },
    ],
  },
  {
    title: "Certifications & Skills",
    description:
      "Discover professional learning opportunities and strengthen your career profile.",
    category: "Professional Growth",
    icon: Award,
    links: [
      { name: "Microsoft Learn", url: "https://learn.microsoft.com/" },
      { name: "Google Skillshop", url: "https://skillshop.withgoogle.com/" },
      { name: "Cisco Networking Academy", url: "https://www.netacad.com/" },
    ],
  },
  {
    title: "Explore Career Paths",
    description:
      "Understand different professions, required skills, and possible career directions.",
    category: "Career Guidance",
    icon: Lightbulb,
    links: [
      { name: "National Career Service", url: "https://www.ncs.gov.in/" },
      { name: "O*NET Online", url: "https://www.onetonline.org/" },
      { name: "India Skills", url: "https://www.indiaskills.gov.in/" },
    ],
  },
];

const categories = [
  "All",
  "Technical Skills",
  "Learning",
  "Career Preparation",
  "Professional Growth",
  "Career Guidance",
];

function Resources() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredResources = resources.filter((resource) => {
    const matchesCategory =
      activeCategory === "All" || resource.category === activeCategory;

    const matchesSearch =
      resource.title.toLowerCase().includes(search.toLowerCase()) ||
      resource.description.toLowerCase().includes(search.toLowerCase()) ||
      resource.category.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#FAFAF5] dark:bg-slate-950">
      <section className="bg-gradient-to-br from-[#192B3F] via-[#234C45] to-[#27845A] px-5 py-16 text-white md:py-20">
        <div className="mx-auto max-w-6xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            <BookOpen size={16} />
            CareerSprout Learning Hub
          </span>

          <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
            Resources to Grow Your Future
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/80 md:text-lg">
            Discover free learning platforms, career tools, and practical
            resources to build skills and move closer to your career goals.
          </p>

          <div className="mx-auto mt-8 flex max-w-xl items-center gap-3 rounded-xl bg-white px-4 py-3 text-slate-600 shadow-lg">
            <Search size={20} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search learning resources..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#192B3F] dark:text-white">
            Explore Learning Resources
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Carefully organized tools and platforms for your career journey.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-[#27845A] text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-[#27845A] hover:text-[#27845A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredResources.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((resource) => {
              const Icon = resource.icon;

              return (
                <article
                  key={resource.title}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="rounded-xl bg-[#DDEFE4] p-3 text-[#27845A]">
                      <Icon size={23} />
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {resource.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#192B3F] dark:text-white">
                    {resource.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {resource.description}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                    {resource.links.map((link) => (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between text-sm font-medium text-[#27845A] hover:underline"
                      >
                        {link.name}
                        <ExternalLink size={15} />
                      </a>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center dark:border-slate-700">
            <Search className="mx-auto mb-3 text-slate-400" size={30} />
            <p className="font-medium text-slate-600 dark:text-slate-300">
              No resources found.
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try another search or category.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default Resources;
