
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Target,
  Sparkles,
  LoaderCircle,
  MessageCircle,
} from "lucide-react";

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

const API_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000";

function CareerSproutAI() {
  const [interest, setInterest] = useState("technology");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(
    "Hi! Welcome to CareerSprout. What would you like to know about your career journey?"
  );
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const selectedCareer =
    interestOptions.find((item) => item.value === interest) ||
    interestOptions[0];

  const suggestions = [
    "How do I start?",
    "Which skills should I learn?",
    "How do I prepare for interviews?",
  ];

  async function handleQuestionSubmit(event) {
    event.preventDefault();

    const userMessage = question.trim();

    if (!userMessage || loading) return;

    setQuestion("");
    setLoading(true);
    setAnswer("Thinking...");

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          history,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to get an AI response."
        );
      }

      const aiReply =
        data.reply || "Sorry, I couldn't generate a response.";

      setAnswer(aiReply);

      setHistory((previousHistory) => [
        ...previousHistory,
        { role: "user", text: userMessage },
        { role: "model", text: aiReply },
      ]);
    } catch (error) {
      console.error("CareerSprout AI Error:", error);

      setAnswer(
        "Sorry, I'm unable to connect right now. Please check that the CareerSprout backend is running and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Career recommendation */}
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
          Explore possible career directions based on your interests.
        </p>

        <Link
          to="/careers"
          className="mt-5 inline-flex items-center gap-2 font-bold text-[#27845A] hover:gap-3"
        >
          Explore careers <ArrowRight size={17} />
        </Link>
      </div>

      {/* AI chatbot */}
      <div className="flex flex-col rounded-3xl border border-white/15 bg-white/[0.07] p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-2xl bg-[#6D5CE8] p-3 text-white">
            <Sparkles size={24} />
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
          className="min-h-32 max-h-64 overflow-y-auto whitespace-pre-wrap rounded-2xl bg-white p-4 text-sm leading-6 text-slate-700"
        >
          {answer}
        </div>

        {loading && (
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-200">
            <LoaderCircle size={15} className="animate-spin" />
            CareerSprout AI is thinking...
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {suggestions.map((item) => (
            <button
              key={item}
              type="button"
              disabled={loading}
              onClick={() => setQuestion(item)}
              className="rounded-full border border-white/25 px-3 py-2 text-xs text-slate-100 transition hover:border-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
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
            disabled={loading}
            className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-4 py-3 text-sm text-[#192B3F] outline-none focus:ring-2 focus:ring-violet-300 disabled:opacity-60"
          />

          <button
            type="submit"
            aria-label="Send question"
            disabled={loading || !question.trim()}
            className="rounded-xl bg-[#6D5CE8] px-4 text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <LoaderCircle size={19} className="animate-spin" />
            ) : (
              <ArrowRight size={19} />
            )}
          </button>
        </form>

        <div className="mt-5 border-t border-white/15 pt-4">
          <Link
            to="/chat"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#6D5CE8] px-5 py-3 font-semibold text-white transition hover:bg-[#5948D6]"
          >
            <MessageCircle size={18} />
            Open Full AI Career Chat
            <ArrowRight size={17} />
          </Link>
        </div>

        <p className="mt-3 text-xs leading-5 text-slate-300">
          Powered by Gemini AI. Get personalized guidance about
          careers, skills, learning roadmaps, resumes, and interviews.
        </p>
      </div>
    </div>
  );
}

export default CareerSproutAI;
