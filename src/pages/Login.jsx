
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Sprout,
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  UserRound,
  ArrowRight,
  Compass,
  GraduationCap,
  TrendingUp,
  Target,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

export default function Login() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [isSignup, setIsSignup] = useState(
    searchParams.get("mode") === "signup"
  );

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    const mode = searchParams.get("mode");
    if (mode === "signup") setIsSignup(true);
    if (mode === "login") setIsSignup(false);
  }, [searchParams]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setMessage("");
  };

  const switchMode = (signupMode) => {
    setIsSignup(signupMode);
    setError("");
    setMessage("");

    setFormData((previous) => ({
      ...previous,
      password: "",
      confirmPassword: "",
    }));

    setSearchParams(
      signupMode ? { mode: "signup" } : {},
      { replace: true }
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    const name = formData.name.trim();
    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (isSignup && !name) {
      setError("Please enter your full name.");
      return;
    }

    if (!email || !password) {
      setError("Please enter your email address and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (isSignup && !/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password)) {
      setError(
        "Use at least 8 characters, including one letter and one number."
      );
      return;
    }

    if (isSignup && password !== formData.confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    if (isSignup && !agreeTerms) {
      setError("Please accept the Terms and Privacy Policy.");
      return;
    }

    /*
      AUTHENTICATION INTEGRATION POINT

      Connect this form to CareerSprout's authentication service.
      For example:
        - Login: authenticate email + password
        - Signup: create an account
        - Remember me: pass rememberMe to the auth service
        - On success: navigate to the appropriate page

      This UI-only version does not create a session.
    */

    setLoading(true);

    try {
      setMessage(
        isSignup
          ? "Your form is validated. Connect account registration to continue."
          : "Your form is validated. Connect login authentication to continue."
      );
    } finally {
      setLoading(false);
    }
  };

  const benefits = [
    {
      icon: Compass,
      title: "Discover your direction",
      description: "Explore careers that match your interests.",
    },
    {
      icon: GraduationCap,
      title: "Learn with a roadmap",
      description: "Build skills with a step-by-step learning plan.",
    },
    {
      icon: TrendingUp,
      title: "Grow with confidence",
      description: "Track your learning and celebrate progress.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 p-0 sm:p-4 lg:p-6">
      <div className="mx-auto grid min-h-screen max-w-[1500px] overflow-hidden bg-white sm:rounded-3xl sm:border sm:border-slate-200 sm:shadow-xl lg:min-h-[calc(100vh-3rem)] lg:grid-cols-[1.05fr_0.95fr]">

        {/* LEFT: CAREERSPROUT BRANDING */}

        <section className="relative hidden overflow-hidden bg-gradient-to-br from-indigo-700 via-indigo-700 to-blue-600 px-10 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-14 xl:py-12">
          <div className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-16 -top-8 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-36 -left-32 h-[450px] w-[450px] rounded-full border-[70px] border-white/5" />

          <Link to="/" className="relative z-10 flex w-fit items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
              <Sprout size={28} />
            </div>
            <div>
              <span className="text-2xl font-extrabold tracking-tight">
                CareerSprout
              </span>
              <p className="mt-0.5 text-xs text-indigo-100">
                Discover. Learn. Grow.
              </p>
            </div>
          </Link>

          <div className="relative z-10 my-12 max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium">
              <Sprout size={16} />
              Your future starts here
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight xl:text-5xl">
              Find Your Career.
              <br />
              <span className="text-cyan-200">Build Your Future.</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-indigo-100">
              Your interests can lead somewhere amazing. Explore career
              paths, discover what to learn, and take your next step with
              CareerSprout.
            </p>

            <div className="mt-9 space-y-4">
              {benefits.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h2 className="font-semibold">{title}</h2>
                    <p className="mt-1 text-sm text-indigo-100">
                      {description}
                    </p>
                  </div>

                  <CheckCircle2
                    size={19}
                    className="ml-auto shrink-0 text-cyan-200"
                  />
                </div>
              ))}
            </div>

            {/* Roadmap illustration built with CSS; no image asset needed */}

            <div className="relative mt-8 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-indigo-100">
                    YOUR NEXT CHAPTER
                  </p>
                  <h3 className="mt-1 text-lg font-bold">
                    Small steps. Big possibilities.
                  </h3>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-200 text-indigo-800">
                  <Target size={25} />
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2">
                <div className="h-2 flex-1 rounded-full bg-cyan-200" />
                <div className="h-2 flex-1 rounded-full bg-cyan-200/70" />
                <div className="h-2 flex-1 rounded-full bg-white/25" />
                <div className="h-2 flex-1 rounded-full bg-white/25" />
              </div>

              <div className="mt-3 flex justify-between text-xs text-indigo-100">
                <span>Explore</span>
                <span>Learn</span>
                <span>Practice</span>
                <span>Grow</span>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-sm text-indigo-100">
            Every great career begins with a first step.
          </p>
        </section>

        {/* RIGHT: LOGIN AND SIGNUP */}

        <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-8 sm:px-10 lg:min-h-0 lg:px-12 xl:px-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-50 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-blue-50 blur-3xl" />

          <div className="relative z-10 w-full max-w-md">

            {/* Mobile branding */}

            <Link to="/" className="mb-9 flex w-fit items-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
                <Sprout size={26} />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                  CareerSprout
                </span>
                <p className="text-xs text-slate-500">
                  Discover. Learn. Grow.
                </p>
              </div>
            </Link>

            <div className="mb-7">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <Sprout size={30} />
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {isSignup ? "Start growing today." : "Welcome back!"}
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
                {isSignup
                  ? "Create your account and take the first step toward your future."
                  : "Sign in to continue exploring your career possibilities."}
              </p>
            </div>

            {/* Mode tabs */}

            <div className="mb-7 grid grid-cols-2 border-b border-slate-200">
              <button
                type="button"
                onClick={() => switchMode(false)}
                className={`relative pb-4 text-sm transition ${
                  !isSignup
                    ? "font-bold text-indigo-700"
                    : "font-medium text-slate-500 hover:text-indigo-600"
                }`}
              >
                Sign In
                {!isSignup && (
                  <span className="absolute bottom-[-1px] left-0 right-0 h-[3px] rounded-full bg-indigo-600" />
                )}
              </button>

              <button
                type="button"
                onClick={() => switchMode(true)}
                className={`relative pb-4 text-sm transition ${
                  isSignup
                    ? "font-bold text-indigo-700"
                    : "font-medium text-slate-500 hover:text-indigo-600"
                }`}
              >
                Create Account
                {isSignup && (
                  <span className="absolute bottom-[-1px] left-0 right-0 h-[3px] rounded-full bg-indigo-600" />
                )}
              </button>
            </div>

            <form onSubmit={handleSubmit} aria-busy={loading} className="space-y-5">
              {isSignup && (
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700">
                    Full name
                  </label>
                  <div className="relative">
                    <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label htmlFor="password" className="text-sm font-semibold text-slate-700">
                    Password
                  </label>

                  {!isSignup && (
                    <Link
                      to="/forgot-password"
                      className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                      Forgot password?
                    </Link>
                  )}
                </div>

                <div className="relative">
                  <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={isSignup ? "new-password" : "current-password"}
                    placeholder={isSignup ? "Create a password" : "Enter your password"}
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-12 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {isSignup && (
                <div>
                  <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold text-slate-700">
                    Confirm password
                  </label>
                  <div className="relative">
                    <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Re-enter your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-12 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((value) => !value)}
                      aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"
                    >
                      {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>
              )}

              {!isSignup && (
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-indigo-600"
                  />
                  Remember me
                </label>
              )}

              {isSignup && (
                <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(event) => setAgreeTerms(event.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-indigo-600"
                  />
                  <span>
                    I agree to the{" "}
                    <Link to="/terms" className="font-semibold text-indigo-600 hover:underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="font-semibold text-indigo-600 hover:underline">
                      Privacy Policy
                    </Link>.
                  </span>
                </label>
              )}

              {error && (
                <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              {message && (
                <div role="status" className="rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm leading-5 text-indigo-800">
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-indigo-600/30 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Please wait..." : isSignup ? "Create Account" : "Sign In"}
                {!loading && <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />}
              </button>
            </form>

            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Your journey starts here
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <p className="text-center text-sm text-slate-600">
              {isSignup ? "Already have an account? " : "New to CareerSprout? "}
              <button
                type="button"
                onClick={() => switchMode(!isSignup)}
                className="font-bold text-indigo-600 hover:text-indigo-800"
              >
                {isSignup ? "Sign in" : "Create an account"}
              </button>
            </p>

            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                <ShieldCheck size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Your journey, your pace
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Explore your options and take the next step toward your goals.
                </p>
              </div>
            </div>

            <p className="mt-6 text-center text-xs text-slate-400">
              © {new Date().getFullYear()} CareerSprout
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

