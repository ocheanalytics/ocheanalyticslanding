import { SCREENSHOTS } from "../data/screenshots";

export default function ScreenshotGallery() {
  return (
    <section id="gallery" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            Preview
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Screenshot Gallery
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            Real views from the Oche Analytics platform — dashboards, metrics and
            performance tracking built for serious players.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SCREENSHOTS.map((screenshot) => (
            <figure
              key={screenshot.label}
              className="glass-card group overflow-hidden rounded-2xl border border-white/10 transition hover:border-white/15"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-oche-surface">
                <img
                  src={screenshot.src}
                  alt={screenshot.alt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                  style={{ objectPosition: screenshot.objectPosition }}
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-oche-bg/80 via-transparent to-transparent" />
              </div>
              <figcaption className="border-t border-white/5 px-4 py-3">
                <p className="text-sm font-medium text-white">
                  {screenshot.label}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
