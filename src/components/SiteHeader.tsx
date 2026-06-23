"use client";

import Link from "next/link";
import { useState } from "react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden>
        <circle cx="9" cy="22" r="6.2" stroke="currentColor" strokeWidth="2" />
        <circle cx="23" cy="22" r="6.2" stroke="currentColor" strokeWidth="2" />
        <path
          d="M9 22l5.5-10H20M14.5 12l4.5 10M20 12h3"
          stroke="var(--color-volt)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display text-lg font-extrabold tracking-tight">
        Cadence
      </span>
    </span>
  );
}

type NavKey = "shop" | "fitting" | "fit" | "admin";

const NAV: { key: NavKey; href: string; label: string }[] = [
  { key: "shop", href: "/", label: "Shop" },
  { key: "fitting", href: "/fitting", label: "Fit Studio" },
  { key: "fit", href: "/fit", label: "Get fitted" },
  { key: "admin", href: "/admin", label: "Coach / Admin" },
];

export function SiteHeader({ active }: { active?: NavKey }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="text-fg transition hover:text-volt"
        >
          <Logo />
        </Link>

        {/* desktop nav */}
        <nav className="hidden items-center gap-1 text-sm sm:flex sm:gap-2">
          {NAV.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={`rounded-full px-3 py-2 font-semibold transition sm:px-4 ${
                active === item.key
                  ? "bg-volt text-ink"
                  : "text-muted hover:text-fg"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* mobile hamburger */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface-2 text-fg sm:hidden"
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* mobile dropdown */}
      {open && (
        <nav className="border-t border-line bg-ink px-5 py-3 sm:hidden">
          <div className="flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  active === item.key
                    ? "bg-volt text-ink"
                    : "text-muted hover:bg-surface-2 hover:text-fg"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
