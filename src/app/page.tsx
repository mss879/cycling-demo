import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { ShopGrid } from "@/components/landing/ShopGrid";

const trust = [
  { icon: "🚚", label: "Free shipping over $99" },
  { icon: "↩️", label: "30-day easy returns" },
  { icon: "📐", label: "Pro fit guarantee" },
  { icon: "🔧", label: "Free first service" },
];

const fitHighlights = [
  {
    icon: "⌨️",
    title: "Manual entry",
    body: "Pop in your measurements and we size every product instantly.",
  },
  {
    icon: "📸",
    title: "Camera scan",
    body: "Snap a photo with a bank card for scale — we read your foot, hand & head.",
    beta: true,
  },
  {
    icon: "📈",
    title: "Coaching match",
    body: "Get paired with a training plan built around your goals.",
  },
];

export default function ShopHome() {
  return (
    <div className="min-h-dvh">
      <SiteHeader active="shop" />

      {/* hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-12 sm:pt-24">
          <div className="max-w-3xl">
            <span className="eyebrow">Premium cycling gear &amp; fit studio</span>
            <h1 className="mt-4 text-5xl font-extrabold leading-[1.02] sm:text-7xl">
              Gear up.
              <br />
              Ride <span className="text-volt">further.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              Shop bikes, kit and tech trusted by riders — then let our Fit
              Studio match every size to your body. No more guesswork.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="#shop" className="btn-primary text-base">
                Shop the collection
              </Link>
              <Link href="/fit" className="btn-ghost text-base">
                📐 Get fit-matched
              </Link>
            </div>
          </div>
        </div>

        {/* trust bar */}
        <div className="border-y border-line/70 bg-ink-2/50">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-5 py-4 sm:grid-cols-4">
            {trust.map((t) => (
              <div
                key={t.label}
                className="flex items-center gap-2 text-sm text-muted"
              >
                <span className="text-lg">{t.icon}</span>
                {t.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* shop */}
      <ShopGrid />

      {/* fitting feature section */}
      <section
        id="fit-studio"
        className="border-t border-line/70 bg-ink-2/40 scroll-mt-20"
      >
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 eyebrow">
                The Fit Studio
                <span className="rounded-full bg-cyan/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-cyan">
                  Beta
                </span>
              </span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Buy the right size,
                <br />
                the <span className="text-volt">first time.</span>
              </h2>
              <p className="mt-4 max-w-md text-muted">
                Most returns come down to fit. Our Fit Studio measures your body
                — by hand or with a quick camera scan — and recommends the exact
                shoe, helmet, glove, kit and frame size for you, plus a coaching
                plan to match your goals.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link href="/fit" className="btn-primary">
                  Start your fitting →
                </Link>
                {/* the kept fitting landing page, reachable as a button */}
                <Link href="/fitting" className="btn-ghost">
                  Explore the Fit Studio
                </Link>
              </div>

              <p className="mt-4 text-xs text-faint">
                Free · takes under 3 minutes · no account needed
              </p>
            </div>

            {/* highlights card */}
            <div className="card p-6">
              <div className="space-y-3">
                {fitHighlights.map((h) => (
                  <div
                    key={h.title}
                    className="flex items-start gap-4 rounded-xl border border-line bg-surface p-4"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface-2 text-xl">
                      {h.icon}
                    </span>
                    <div>
                      <p className="flex items-center gap-2 font-semibold">
                        {h.title}
                        {h.beta && (
                          <span className="rounded-full bg-cyan/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-cyan">
                            Beta
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 text-sm text-muted">{h.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-line/70">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 py-8 text-sm text-faint sm:flex-row sm:items-center">
          <span>Cadence — prototype demo · {new Date().getFullYear()}</span>
          <div className="flex gap-4">
            <Link href="/fitting" className="hover:text-fg">
              Fit Studio
            </Link>
            <Link href="/fit" className="hover:text-fg">
              Get fitted
            </Link>
            <Link href="/admin" className="hover:text-fg">
              Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
