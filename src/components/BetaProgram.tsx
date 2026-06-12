const playerLevels = [
  {
    label: "Beginner",
    description: "Just starting out or returning to the game",
    accent: "border-opal-green/40 bg-opal-green/10 text-opal-green",
  },
  {
    label: "Intermediate",
    description: "Regular pub or social league player",
    accent: "border-opal-teal/40 bg-opal-teal/10 text-opal-teal",
  },
  {
    label: "Advanced",
    description: "Consistent performer with strong fundamentals",
    accent: "border-opal-blue/40 bg-opal-blue/10 text-opal-blue",
  },
  {
    label: "Competitive",
    description: "Tournament and league competitor",
    accent: "border-opal-orange/40 bg-opal-orange/10 text-opal-orange",
  },
];

export default function BetaProgram() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="glow-orb right-0 top-1/2 h-80 w-80 -translate-y-1/2 bg-opal-orange/10" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass-card opal-gradient-border overflow-hidden rounded-3xl">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-12">
              <p className="text-sm font-semibold uppercase tracking-widest text-opal-green">
                Beta Tester Program
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                Help Shape Oche Analytics
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
                We are looking for players from all skill levels to help test
                and improve Oche Analytics before launch.
              </p>
              <p className="mt-4 text-sm text-slate-500">
                Your feedback directly influences features, usability and the
                analytics that matter most to real players.
              </p>
            </div>

            <div className="border-t border-white/5 bg-white/[0.02] p-8 sm:p-12 lg:border-t-0 lg:border-l">
              <p className="mb-6 text-sm font-medium text-slate-300">
                Players we are looking for:
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {playerLevels.map((level) => (
                  <div
                    key={level.label}
                    className={`rounded-xl border p-4 ${level.accent}`}
                  >
                    <h3 className="font-semibold">{level.label}</h3>
                    <p className="mt-1 text-xs leading-relaxed opacity-80 text-slate-300">
                      {level.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
