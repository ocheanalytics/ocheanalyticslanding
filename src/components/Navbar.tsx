export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-oche-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
              <circle
                cx="12"
                cy="12"
                r="7"
                stroke="url(#logoGrad)"
                strokeWidth="1.5"
              />
              <circle cx="12" cy="12" r="2.5" fill="url(#logoGrad)" />
              <defs>
                <linearGradient id="logoGrad" x1="5" y1="5" x2="19" y2="19">
                  <stop stopColor="#3b82f6" />
                  <stop offset="0.35" stopColor="#14b8a6" />
                  <stop offset="0.65" stopColor="#f97316" />
                  <stop offset="1" stopColor="#22c55e" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="text-sm font-semibold tracking-wide text-white sm:text-base">
            Oche Analytics
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#features" className="transition-colors hover:text-white">
            Features
          </a>
          <a href="#gallery" className="transition-colors hover:text-white">
            Gallery
          </a>
          <a href="#roadmap" className="transition-colors hover:text-white">
            Roadmap
          </a>
        </nav>

        <a
          href="#beta-signup"
          className="rounded-lg bg-gradient-to-r from-opal-blue via-opal-teal to-opal-green px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-opal-teal/20 transition hover:brightness-110 sm:text-sm"
        >
          Join Beta
        </a>
      </div>
    </header>
  );
}
