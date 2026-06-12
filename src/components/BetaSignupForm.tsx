import { useState, type FormEvent } from "react";
import type { AverageRange, Experience } from "../types/betaSignup";
import { saveBetaSignup } from "../utils/betaStorage";

const AVERAGE_RANGES: AverageRange[] = [
  "0-40",
  "40-50",
  "50-60",
  "60-70",
  "70+",
];

const EXPERIENCE_OPTIONS: Experience[] = [
  "Casual Player",
  "League Player",
  "Tournament Player",
];

const inputClass =
  "w-full min-h-12 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-500 outline-none transition focus:border-white/25 focus:ring-1 focus:ring-white/10 sm:text-sm";

const labelClass = "mb-1.5 block text-sm font-medium text-slate-300";

export default function BetaSignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [averageRange, setAverageRange] = useState<AverageRange>("50-60");
  const [experience, setExperience] = useState<Experience>("Casual Player");
  const [comments, setComments] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !country.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    saveBetaSignup({
      name: name.trim(),
      email: email.trim(),
      country: country.trim(),
      averageRange,
      experience,
      comments: comments.trim(),
    });

    setSubmitted(true);
    setName("");
    setEmail("");
    setCountry("");
    setAverageRange("50-60");
    setExperience("Casual Player");
    setComments("");
  }

  return (
    <section id="beta-signup" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            Get Early Access
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Register Beta Interest
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Join the waitlist and be among the first to experience Oche
            Analytics.
          </p>
        </div>

        <div className="glass-card mt-10 rounded-2xl border border-white/10 p-5 sm:p-8">
          {submitted ? (
            <div className="py-6 text-center sm:py-8">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
                <svg
                  className="h-7 w-7 text-emerald-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white">
                You&apos;re on the list!
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Thanks for registering your interest. We&apos;ll be in touch
                when beta access opens.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 min-h-11 text-sm font-medium text-slate-300 underline-offset-4 transition hover:text-white hover:underline"
              >
                Register another player
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="name" className={labelClass}>
                  Name <span className="text-slate-500">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>
                  Email <span className="text-slate-500">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="country" className={labelClass}>
                  Country <span className="text-slate-500">*</span>
                </label>
                <input
                  id="country"
                  type="text"
                  required
                  autoComplete="country-name"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className={inputClass}
                  placeholder="Australia"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="averageRange" className={labelClass}>
                    Average Range
                  </label>
                  <select
                    id="averageRange"
                    value={averageRange}
                    onChange={(e) =>
                      setAverageRange(e.target.value as AverageRange)
                    }
                    className={inputClass}
                  >
                    {AVERAGE_RANGES.map((range) => (
                      <option
                        key={range}
                        value={range}
                        className="bg-oche-surface"
                      >
                        {range}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="experience" className={labelClass}>
                    Experience
                  </label>
                  <select
                    id="experience"
                    value={experience}
                    onChange={(e) =>
                      setExperience(e.target.value as Experience)
                    }
                    className={inputClass}
                  >
                    {EXPERIENCE_OPTIONS.map((opt) => (
                      <option
                        key={opt}
                        value={opt}
                        className="bg-oche-surface"
                      >
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="comments" className={labelClass}>
                  Comments
                </label>
                <textarea
                  id="comments"
                  rows={4}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  className={`${inputClass} min-h-[7rem] resize-y sm:resize-none`}
                  placeholder="Tell us about your darts experience (optional)"
                />
              </div>

              {error && (
                <p
                  className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-12 rounded-xl border border-white/15 bg-white/10 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15 active:scale-[0.99]"
              >
                Register Beta Interest
              </button>

              <p className="text-center text-xs text-slate-500">
                No spam. We&apos;ll only contact you about beta access.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
