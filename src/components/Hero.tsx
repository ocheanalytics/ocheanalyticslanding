const joinBetaClass =
  "inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-opal-blue via-opal-teal to-opal-green px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-opal-teal/25 transition hover:brightness-110 sm:px-8 sm:py-3.5";

function DashboardPreview() {
  return (
    <div className="glass-card relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.03] px-4 py-3">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-amber-500/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
        </div>
        <div className="flex flex-1 justify-center">
          <span className="rounded-md bg-white/5 px-3 py-0.5 font-mono text-[10px] text-slate-500 sm:text-xs">
            ocheanalytics.com/app
          </span>
        </div>
      </div>
      <img
        src="/screenshots/dashboard.png"
        alt="Oche Analytics dashboard showing match statistics, averages and performance trends"
        className="w-full h-auto"
        loading="eager"
      />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      <div className="glow-orb -top-32 left-1/4 h-96 w-96 bg-opal-blue/20" />
      <div className="glow-orb top-20 right-0 h-80 w-80 bg-opal-teal/15" />
      <div className="glow-orb bottom-0 left-1/2 h-64 w-64 bg-opal-orange/10" />
      <div className="grid-bg absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Oche Analytics
            </h1>

            <p className="mt-4 text-lg font-medium text-slate-300 sm:text-xl">
              The next generation of darts performance analytics.
            </p>

            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-slate-400 sm:text-lg lg:mx-0">
              Track performance, discover trends, analyse matches and improve
              faster with advanced darts analytics.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
              <a href="#beta-signup" className={`${joinBetaClass} w-full sm:w-auto`}>
                Join Beta
              </a>
              <a
                href="#features"
                className="inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10 sm:w-auto sm:px-8 sm:py-3.5"
              >
                View Features
              </a>
            </div>
          </div>

          <div className="relative w-full max-w-xl justify-self-center lg:max-w-none lg:justify-self-end">
            <DashboardPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
