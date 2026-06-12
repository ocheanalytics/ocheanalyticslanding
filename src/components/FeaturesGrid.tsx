const features = [
  {
    title: "Match Analysis",
    description:
      "Track averages, checkouts, scoring and trends.",
    color: "border-opal-blue/30",
    glow: "shadow-opal-blue/10",
    accent: "text-opal-blue",
  },
  {
    title: "Performance Dashboard",
    description:
      "Visualise strengths, weaknesses and progress.",
    color: "border-opal-teal/30",
    glow: "shadow-opal-teal/10",
    accent: "text-opal-teal",
  },
  {
    title: "Career Mode",
    description:
      "Build your ranking and compete through a realistic darts career.",
    color: "border-opal-green/30",
    glow: "shadow-opal-green/10",
    accent: "text-opal-green",
  },
  {
    title: "Screenshot Import",
    description:
      "Import match screenshots from popular scoring apps.",
    color: "border-opal-orange/30",
    glow: "shadow-opal-orange/10",
    accent: "text-opal-orange",
  },
  {
    title: "AI Insights",
    description:
      "Understand your game with automated analysis.",
    color: "border-opal-blue/30",
    glow: "shadow-opal-blue/10",
    accent: "text-opal-blue",
  },
  {
    title: "Future Camera Scoring",
    description:
      "Planned support for automatic board recognition.",
    color: "border-opal-teal/30",
    glow: "shadow-opal-teal/10",
    accent: "text-opal-teal",
  },
];

export default function FeaturesGrid() {
  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="glow-orb top-1/2 left-0 h-72 w-72 -translate-y-1/2 bg-opal-blue/10" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-opal-blue">
            Capabilities
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Built for Serious Players
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            Every feature designed to give you a competitive edge on and off the
            oche.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`glass-card rounded-2xl border ${feature.color} p-6 shadow-lg ${feature.glow} transition hover:-translate-y-0.5 hover:border-white/15`}
            >
              <div className={`text-xs font-bold uppercase tracking-widest ${feature.accent}`}>
                Feature
              </div>
              <h3 className="mt-3 text-xl font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
