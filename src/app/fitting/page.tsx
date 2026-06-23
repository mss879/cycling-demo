import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

const steps = [
  {
    n: "01",
    title: "Tell us about you",
    body: "Contact details, your discipline, and what you want from your riding.",
    emoji: "📝",
  },
  {
    n: "02",
    title: "Get measured",
    body: "Enter your body measurements manually — or use the beta camera scan.",
    emoji: "📐",
  },
  {
    n: "03",
    title: "Get matched",
    body: "Instant gear sizing and a coaching plan tailored to your goals.",
    emoji: "🎯",
  },
];

const measures = ["Foot", "Hand", "Head", "Chest", "Shoulders", "Torso"];

export default function FittingLanding() {
  return (
    <div className="min-h-dvh">
      <SiteHeader active="fitting" />

      {/* hero */}
      <section className="relative mx-auto max-w-6xl px-5 pt-16 pb-20 sm:pt-24">
        <div className="max-w-3xl">
          <span className="eyebrow">Cycling fit &amp; coaching studio</span>
          <h1 className="mt-4 text-5xl font-extrabold leading-[1.02] sm:text-7xl">
            Ride gear that
            <br />
            actually{" "}
            <span className="text-volt">fits you.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Cadence measures your body and matches you to the right shoes,
            helmet, kit and bike — then pairs you with a coach to hit your goals.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/fit" className="btn-primary text-base">
              Start your fitting →
            </Link>
            <Link href="/" className="btn-ghost text-base">
              Browse the shop
            </Link>
            <Link href="/admin" className="btn-ghost text-base">
              Coach / admin view
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-faint">We measure:</span>
            {measures.map((m) => (
              <span key={m} className="chip">
                {m}
              </span>
            ))}
          </div>
        </div>

        {/* floating beta badge */}
        <div className="pointer-events-none absolute right-5 top-10 hidden lg:block">
          <div className="card max-w-xs p-5">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-cyan/15 text-cyan">
                📸
              </span>
              <div>
                <p className="text-sm font-semibold">Camera Scan</p>
                <span className="rounded-full bg-cyan/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-cyan">
                  Beta
                </span>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted">
              Snap a photo with a bank card for scale — we calculate your foot,
              head &amp; hand size automatically.
            </p>
          </div>
        </div>
      </section>

      {/* steps */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="grid gap-4 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="card p-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-faint">
                  {s.n}
                </span>
                <span className="text-2xl">{s.emoji}</span>
              </div>
              <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 card flex flex-col items-start justify-between gap-4 p-7 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-xl font-bold">Ready in under 3 minutes</h3>
            <p className="mt-1 text-sm text-muted">
              No account needed. Your fit profile goes straight to our coaches.
            </p>
          </div>
          <Link href="/fit" className="btn-primary shrink-0">
            Get fitted now
          </Link>
        </div>
      </section>

      <footer className="border-t border-line/70">
        <div className="mx-auto max-w-6xl px-5 py-8 text-sm text-faint">
          Cadence — prototype demo · {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  );
}
