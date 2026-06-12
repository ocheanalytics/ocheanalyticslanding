const highlights = [
  {
    title: "Match Tracking",
    description:
      "Log every leg, set and match with precision. Build a complete record of your competitive history.",
    accent: "from-opal-blue to-opal-blue/50",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
      />
    ),
  },
  {
    title: "Performance Analysis",
    description:
      "Break down averages, checkout rates, scoring patterns and consistency across every session.",
    accent: "from-opal-teal to-opal-teal/50",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
      />
    ),
  },
  {
    title: "Career Progression",
    description:
      "Track your development over time. See how your game evolves from casual play to competitive level.",
    accent: "from-opal-green to-opal-green/50",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
      />
    ),
  },
  {
    title: "AI-Powered Insights",
    description:
      "Automated analysis surfaces trends, weaknesses and opportunities you might otherwise miss.",
    accent: "from-opal-orange to-opal-orange/50",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
      />
    ),
  },
  {
    title: "Screenshot Import",
    description:
      "Import match screenshots from popular scoring apps to populate your analytics instantly.",
    accent: "from-opal-blue to-opal-teal",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    ),
  },
  {
    title: "Future Camera Scoring",
    description:
      "Planned support for automatic board recognition — score matches hands-free with your camera.",
    accent: "from-opal-teal to-opal-green",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
      />
    ),
  },
];

export default function WhatIsOche() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-opal-teal">
            Platform Overview
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            What is Oche Analytics?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            A darts performance analytics platform built for players who want
            more than a scoreboard. Oche Analytics transforms raw match data into
            actionable intelligence — helping you understand your game, track
            improvement and compete at your best.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="glass-card group rounded-2xl p-6 transition hover:border-white/15"
            >
              <div
                className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${item.accent} p-2.5`}
              >
                <svg
                  className="h-5 w-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  {item.icon}
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
