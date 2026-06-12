export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-oche-surface/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center gap-2.5 sm:justify-start">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                  <circle
                    cx="12"
                    cy="12"
                    r="7"
                    stroke="url(#footerGrad)"
                    strokeWidth="1.5"
                  />
                  <circle cx="12" cy="12" r="2.5" fill="url(#footerGrad)" />
                  <defs>
                    <linearGradient id="footerGrad" x1="5" y1="5" x2="19" y2="19">
                      <stop stopColor="#3b82f6" />
                      <stop offset="0.35" stopColor="#14b8a6" />
                      <stop offset="0.65" stopColor="#f97316" />
                      <stop offset="1" stopColor="#22c55e" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span className="text-base font-semibold text-white">
                Oche Analytics
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-500">
              Performance Analytics for Darts
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
            <a href="#" className="transition hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="transition hover:text-white">
              Terms
            </a>
            <a href="#" className="transition hover:text-white">
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-white/5 pt-8 text-center text-xs text-slate-600">
          &copy; {new Date().getFullYear()} Oche Analytics. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
