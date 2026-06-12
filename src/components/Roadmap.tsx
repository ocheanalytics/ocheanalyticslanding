const milestones = [
  {
    phase: "Now",
    title: "Beta Testing",
    description:
      "Onboarding early testers, refining core analytics and gathering player feedback.",
    active: true,
    color: "bg-opal-green",
    border: "border-opal-green/40",
  },
  {
    phase: "Next",
    title: "Screenshot Import Expansion",
    description:
      "Support for additional scoring apps and faster match data ingestion.",
    active: false,
    color: "bg-opal-teal",
    border: "border-opal-teal/40",
  },
  {
    phase: "Later",
    title: "Career Mode Evolution",
    description:
      "Deeper progression systems, rankings and competitive career simulation.",
    active: false,
    color: "bg-opal-blue",
    border: "border-opal-blue/40",
  },
  {
    phase: "Future",
    title: "AI Camera Scoring",
    description:
      "Automatic board recognition for hands-free match scoring and analysis.",
    active: false,
    color: "bg-opal-orange",
    border: "border-opal-orange/40",
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-opal-blue">
            Product Roadmap
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Where We&apos;re Headed
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            A clear path from beta to the full Oche Analytics experience.
          </p>
        </div>

        <div className="relative mt-14 space-y-6">
          <div className="absolute left-5 top-3 bottom-3 w-px bg-gradient-to-b from-opal-green via-opal-teal to-opal-orange" />

          {milestones.map((item) => (
            <div key={item.phase} className="relative flex gap-5 pl-1">
              <div
                className={`relative z-10 mt-5 h-8 w-8 shrink-0 rounded-full ${item.color} ring-4 ring-oche-bg`}
              />

              <div
                className={`glass-card flex-1 rounded-2xl border p-6 ${item.border} ${
                  item.active ? "shadow-lg shadow-opal-green/10" : ""
                }`}
              >
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white ${item.color}`}
                >
                  {item.phase}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
