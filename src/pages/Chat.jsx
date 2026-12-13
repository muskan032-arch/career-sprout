
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Bot,
  Send,
  Mic,
  Volume2,
  Square,
  Plus,
  Sparkles,
  Compass,
  Map,
  Code,
  BriefcaseBusiness,
  LoaderCircle,
} from "lucide-react";

const API_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000";

const suggestions = [
  {
    icon: Compass,
    title: "Explore careers",
    prompt: "Help me explore careers based on my interests.",
  },
  {
    icon: Map,
    title: "Build a roadmap",
    prompt: "Create a beginner-friendly career learning roadmap for me.",
  },
  {
    icon: Code,
    title: "Learn new skills",
    prompt: "Which technical skills should I learn as a beginner?",
  },
  {
    icon: BriefcaseBusiness,
    title: "Prepare for jobs",
    prompt: "How should I prepare for my first job interview?",
  },
];

function Chat() {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      window.speechSynthesis?.cancel();
    };
  }, []);

  async function sendMessage(text = question) {
    const userMessage = text.trim();

    if (!userMessage || loading) return;

    const previousMessages = messages;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: userMessage },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          history: previousMessages.map((item) => ({
            role: item.role,
            text: item.text,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "AI response failed.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "model",
          text: data.reply || "I couldn't generate a response.",
        },
      ]);
    } catch (error) {
      console.error("Chat error:", error);

      setMessages((previous) => [
        ...previous,
        {
          role: "model",
          text: "I'm having trouble connecting right now. Please check your internet connection and try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function startVoiceInput() {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Voice input is not supported in this browser. Please try Google Chrome or Microsoft Edge."
      );
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => setListening(true);

    recognition.onresult = (event) => {
      let transcript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }

      setQuestion(transcript);
    };

    recognition.onerror = () => {
      setListening(false);
    };

    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    recognition.start();
  }

  function speakMessage(text) {
    if (!window.speechSynthesis) {
      alert("Voice output is not supported in this browser.");
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = 1;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }

  function startNewChat() {
    recognitionRef.current?.stop();
    window.speechSynthesis?.cancel();
    setMessages([]);
    setQuestion("");
    setListening(false);
    setSpeaking(false);
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8FAFC] text-[#192B3F]">

      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-5 md:flex">

        <Link to="/" className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#27845A] text-white">
            <Sparkles size={22} />
          </div>

          <div>
            <h1 className="text-lg font-extrabold">CareerSprout</h1>
            <p className="text-xs text-slate-500">AI Career Mentor</p>
          </div>
        </Link>

        <button
          onClick={startNewChat}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#27845A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#206C4A]"
        >
          <Plus size={18} />
          New conversation
        </button>

        <div className="mt-9">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
            Your workspace
          </p>

          <Link
            to="/assessment"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600 hover:bg-slate-50"
          >
            <Compass size={18} />
            Career assessment
          </Link>

          <Link
            to="/careers"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600 hover:bg-slate-50"
          >
            <Map size={18} />
            Explore careers
          </Link>
        </div>

        <div className="mt-auto rounded-2xl bg-[#F0F7F1] p-4">
          <Sparkles size={20} className="mb-2 text-[#27845A]" />
          <p className="text-sm font-bold">Your future starts here.</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Explore possibilities, develop skills and build your career.
          </p>
        </div>
      </aside>

      {/* Main chat area */}
      <main className="flex min-w-0 flex-1 flex-col">

        {/* Header */}
        <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              aria-label="Back to home"
            >
              <ArrowLeft size={20} />
            </Link>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6D5CE8] text-white">
              <Bot size={22} />
            </div>

            <div>
              <h2 className="font-bold">CareerSprout AI</h2>
              <p className="text-xs text-[#27845A]">
                <span className="mr-1 inline-block h-2 w-2 rounded-full bg-green-500" />
                Your personal career mentor
              </p>
            </div>
          </div>

          <button
            onClick={startNewChat}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">New chat</span>
          </button>
        </header>

        {/* Conversation */}
        <section className="flex-1 overflow-y-auto px-4 py-8 sm:px-8">

          <div className="mx-auto flex min-h-full w-full max-w-4xl flex-col">

            {messages.length === 0 ? (
              <div className="my-auto py-10">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8E5FF] text-[#6D5CE8]">
                  <Sparkles size={28} />
                </div>

                <p className="mb-2 text-sm font-semibold text-[#27845A]">
                  YOUR PERSONAL AI CAREER MENTOR
                </p>

                <h1 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                  Let's find your next
                  <span className="text-[#27845A]"> big opportunity.</span>
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                  Ask questions, explore career paths, discover skills or
                  create a learning roadmap. Let's figure out your next step
                  together.
                </p>

                <div className="mt-10 grid gap-3 sm:grid-cols-2">
                  {suggestions.map((item) => {
                    const Icon = item.icon;

                    return (
                      <button
                        key={item.title}
                        onClick={() => sendMessage(item.prompt)}
                        disabled={loading}
                        className="group rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-[#27845A] hover:shadow-md disabled:opacity-50"
                      >
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4ED] text-[#27845A]">
                          <Icon size={20} />
                        </div>

                        <h3 className="font-bold">{item.title}</h3>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {item.prompt}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-7 py-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex gap-3 ${
                      message.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {message.role === "model" && (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#6D5CE8] text-white">
                        <Bot size={19} />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 sm:max-w-[75%] ${
                        message.role === "user"
                          ? "rounded-br-sm bg-[#27845A] text-white"
                          : "rounded-bl-sm border border-slate-200 bg-white text-slate-700 shadow-sm"
                      }`}
                    >
                      <p className="whitespace-pre-wrap text-sm leading-7">
                        {message.text}
                      </p>

                      {message.role === "model" && (
                        <button
                          onClick={() => speakMessage(message.text)}
                          className="mt-3 flex items-center gap-2 text-xs text-slate-400 hover:text-[#6D5CE8]"
                        >
                          <Volume2 size={15} />
                          Listen to response
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex items-center gap-3 text-sm text-slate-500">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6D5CE8] text-white">
                      <Bot size={19} />
                    </div>
                    <div className="flex items-center gap-2">
                      <LoaderCircle size={16} className="animate-spin" />
                      CareerSprout is thinking...
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </section>

        {/* Message composer */}
        <footer className="shrink-0 border-t border-slate-200 bg-white px-4 py-4 sm:px-8 sm:py-5">

          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className="mx-auto max-w-4xl"
          >
            <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-2 shadow-sm focus-within:border-[#6D5CE8] focus-within:ring-2 focus-within:ring-violet-100">

              <textarea
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !event.shiftKey
                  ) {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask anything about your career..."
                rows={1}
                disabled={loading}
                className="max-h-32 min-h-11 min-w-0 flex-1 resize-y bg-transparent px-3 py-3 text-sm outline-none placeholder:text-slate-400 disabled:opacity-60"
              />

              <button
                type="button"
                onClick={startVoiceInput}
                disabled={loading}
                title="Speak your question"
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition ${
                  listening
                    ? "animate-pulse bg-red-500 text-white"
                    : "text-slate-500 hover:bg-slate-200"
                }`}
              >
                <Mic size={20} />
              </button>

              <button
                type="submit"
                disabled={loading || !question.trim()}
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6D5CE8] text-white transition hover:bg-violet-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {loading ? (
                  <LoaderCircle size={19} className="animate-spin" />
                ) : (
                  <Send size={19} />
                )}
              </button>
            </div>

            <p className="mt-3 text-center text-[11px] text-slate-400">
              CareerSprout AI can make mistakes. Verify important career information.
              {listening && " Listening... Speak now."}
            </p>
          </form>
        </footer>
      </main>
    </div>
  );
}

export default Chat;
