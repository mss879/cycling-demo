import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { ShopGrid } from "@/components/landing/ShopGrid";

const trust = [
  {
    icon: (
      <svg className="h-5 w-5 text-volt" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    label: "Free shipping over $99"
  },
  {
    icon: (
      <svg className="h-5 w-5 text-volt" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <polyline points="3 3 3 8 8 8" />
      </svg>
    ),
    label: "30-day easy returns"
  },
  {
    icon: (
      <svg className="h-5 w-5 text-volt" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M21.3 8.7a4.95 4.95 0 0 0-7-7l-13 13a4.95 4.95 0 0 0 7 7l13-13Z" />
        <path d="m5 15 1-1" />
        <path d="m8.5 11.5 1-1" />
        <path d="m12 8 1-1" />
        <path d="m15.5 4.5 1-1" />
      </svg>
    ),
    label: "Pro fit guarantee"
  },
  {
    icon: (
      <svg className="h-5 w-5 text-volt" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    label: "Free first service"
  },
];

const fitHighlights = [
  {
    icon: (
      <svg className="h-5 w-5 text-cyan" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M6 8h.01" />
        <path d="M10 8h.01" />
        <path d="M14 8h.01" />
        <path d="M18 8h.01" />
        <path d="M6 12h.01" />
        <path d="M18 12h.01" />
        <path d="M7 16h10" />
      </svg>
    ),
    title: "Manual entry",
    body: "Pop in your measurements and we size every product instantly.",
  },
  {
    icon: (
      <svg className="h-5 w-5 text-cyan" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    ),
    title: "Camera scan",
    body: "Snap a photo with a bank card for scale — we read your foot, hand & head.",
    beta: true,
  },
  {
    icon: (
      <svg className="h-5 w-5 text-cyan" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
    title: "Coaching match",
    body: "Get paired with a training plan built around your goals.",
  },
];

export default function ShopHome() {
  return (
    <div className="min-h-dvh bg-ink">
      <SiteHeader active="shop" />

      {/* hero */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 lg:pt-28">
        {/* Glow Effects */}
        <div className="pointer-events-none absolute top-0 right-1/4 h-[500px] w-[500px] rounded-full bg-volt/5 blur-[120px]" />
        <div className="pointer-events-none absolute -top-40 -left-40 h-[400px] w-[400px] rounded-full bg-cyan/5 blur-[100px]" />

        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Col */}
            <div className="lg:col-span-7">
              <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-volt/20 bg-volt/5 px-3 py-1 font-semibold tracking-[0.2em] text-volt uppercase text-[10px]">
                ⚡ Premium cycling gear &amp; fit studio
              </span>
              <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
                Gear up.
                <br />
                Ride <span className="relative inline-block text-volt">
                  further.
                  <span className="absolute bottom-1.5 left-0 -z-10 h-3 w-full bg-volt/10" />
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                Shop premium bikes, kit, and cycling technology trusted by professional riders. 
                Our integrated <span className="text-fg font-semibold">Fit Studio</span> matches 
                every product size perfectly to your unique body dimensions.
              </p>
              
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link href="#shop" className="btn-primary px-8 py-3.5 text-base hover:shadow-[0_12px_40px_-5px_rgba(194,247,63,0.6)]">
                  Shop Collection
                </Link>
                <Link href="/fit" className="btn-ghost px-8 py-3.5 text-base border-line bg-surface hover:bg-surface-2">
                  📐 Get Fit-Matched
                </Link>
              </div>
            </div>

            {/* Right Col */}
            <div className="relative lg:col-span-5">
              <div className="relative mx-auto max-w-[420px] lg:max-w-none">
                {/* Visual Accent Box */}
                <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-volt/30 via-cyan/20 to-transparent opacity-60 blur-lg" />
                
                {/* Main Hero Card */}
                <div className="relative overflow-hidden rounded-3xl border border-line/80 bg-surface/50 p-3 backdrop-blur-md shadow-2xl">
                  <div className="aspect-square w-full overflow-hidden rounded-2xl bg-ink/50 border border-line/50 relative group">
                    <img
                      src="/images/hero_visual.png"
                      alt="Cadence High-End Carbon Fiber Bicycle Frame"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-line/60 bg-surface/85 p-3 backdrop-blur-md">
                      <p className="text-xs font-semibold uppercase tracking-wider text-volt">Featured Tech</p>
                      <p className="mt-0.5 text-sm font-bold text-fg">Cadence SL Carbon Frameset</p>
                    </div>
                  </div>
                </div>

                {/* Micro floating info tag */}
                <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-line bg-surface-2/95 p-4 shadow-xl backdrop-blur-sm sm:flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-volt/10 text-volt">
                    🎯
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-faint">Precision Match</p>
                    <p className="text-sm font-bold text-fg">100% Size Accuracy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* trust bar */}
        <div className="mt-20 border-y border-line/50 bg-surface/30 backdrop-blur-sm">
          <div className="mx-auto max-w-6xl px-5 py-6">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {trust.map((t) => (
                <div
                  key={t.label}
                  className="flex items-center gap-3 text-sm font-medium text-muted hover:text-fg transition duration-200"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface border border-line/80 text-lg">
                    {t.icon}
                  </span>
                  {t.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* shop */}
      <ShopGrid />

      {/* fitting feature section */}
      <section
        id="fit-studio"
        className="border-t border-line/50 bg-gradient-to-b from-surface/20 to-ink scroll-mt-20"
      >
        <div className="mx-auto max-w-6xl px-5 py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 eyebrow rounded-full border border-cyan/20 bg-cyan/5 px-3 py-1 font-semibold text-[10px] tracking-[0.2em] uppercase text-cyan">
                The Fit Studio
                <span className="rounded-full bg-cyan/20 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-cyan border border-cyan/30">
                  Beta
                </span>
              </span>
              <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Buy the right size,
                <br />
                the <span className="text-volt">first time.</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Most returns come down to sizing issues. Our integrated Fit Studio measures your body 
                using manual input or a quick camera scan. It instantly recommends the exact shoe, helmet, glove, 
                and frame size to optimize your riding comfort and power.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/fit" className="btn-primary px-6 py-3">
                  Start Your Fitting →
                </Link>
                <Link href="/fitting" className="btn-ghost px-6 py-3 border-line bg-surface hover:bg-surface-2">
                  Explore Fit Studio
                </Link>
              </div>

              <p className="mt-5 text-xs text-faint flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-volt animate-pulse" />
                Free · takes under 3 minutes · no account needed
              </p>
            </div>

            {/* highlights card */}
            <div className="card p-6 border-line bg-surface/40 backdrop-blur-md shadow-xl relative overflow-hidden">
              <div className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-cyan/5 blur-[50px]" />
              <div className="space-y-4">
                {fitHighlights.map((h) => (
                  <div
                    key={h.title}
                    className="group flex items-start gap-4 rounded-xl border border-line bg-surface/60 p-4 transition-all duration-300 hover:border-line-2 hover:bg-surface hover:-translate-x-1"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface-2 border border-line transition-all group-hover:border-cyan/30 group-hover:bg-cyan/10">
                      {h.icon}
                    </span>
                    <div>
                      <p className="flex items-center gap-2 font-bold text-fg">
                        {h.title}
                        {h.beta && (
                          <span className="rounded-full bg-cyan/10 border border-cyan/20 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-cyan">
                            Beta
                          </span>
                        )}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{h.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-line/50 bg-ink-2">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-10 text-sm text-faint sm:flex-row sm:items-center">
          <span>Cadence — premium prototype · {new Date().getFullYear()}</span>
          <div className="flex gap-6">
            <Link href="/fitting" className="hover:text-fg transition duration-200">
              Fit Studio
            </Link>
            <Link href="/fit" className="hover:text-fg transition duration-200">
              Get fitted
            </Link>
            <Link href="/admin" className="hover:text-fg transition duration-200">
              Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
