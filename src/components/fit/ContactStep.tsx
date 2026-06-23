"use client";

import type { Discipline, Experience } from "@/lib/types";

export interface Contact {
  full_name: string;
  email: string;
  phone: string;
  experience: Experience | "";
  discipline: Discipline | "";
  goals: string;
}

const experiences: { value: Experience; label: string }[] = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
  { value: "racer", label: "Racer" },
];

const disciplines: { value: Discipline; label: string; emoji: string }[] = [
  { value: "road", label: "Road", emoji: "🚴" },
  { value: "gravel", label: "Gravel", emoji: "🪨" },
  { value: "mtb", label: "MTB", emoji: "⛰️" },
  { value: "commute", label: "Commute", emoji: "🏙️" },
  { value: "track", label: "Track", emoji: "🏟️" },
];

export function ContactStep({
  value,
  onChange,
  onNext,
}: {
  value: Contact;
  onChange: React.Dispatch<React.SetStateAction<Contact>>;
  onNext: () => void;
}) {
  // Functional update so rapid edits to different fields can't clobber each
  // other via a stale closure.
  const set = <K extends keyof Contact>(key: K, v: Contact[K]) =>
    onChange((prev) => ({ ...prev, [key]: v }));

  const canContinue = value.full_name.trim().length > 1;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (canContinue) onNext();
      }}
      className="card p-6 sm:p-8"
    >
      <h2 className="text-2xl font-bold">Let&apos;s get to know you</h2>
      <p className="mt-1 text-sm text-muted">
        So our coaches can follow up with the right recommendations.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="field sm:col-span-2">
          <label className="label">Full name *</label>
          <input
            className="input"
            placeholder="Alex Rivera"
            value={value.full_name}
            onChange={(e) => set("full_name", e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            placeholder="alex@email.com"
            value={value.email}
            onChange={(e) => set("email", e.target.value)}
          />
        </div>
        <div className="field">
          <label className="label">Phone</label>
          <input
            className="input"
            placeholder="+1 555 010 0100"
            value={value.phone}
            onChange={(e) => set("phone", e.target.value)}
          />
        </div>
      </div>

      <div className="mt-6 field">
        <label className="label">Experience level</label>
        <div className="flex flex-wrap gap-2">
          {experiences.map((x) => (
            <button
              key={x.value}
              type="button"
              onClick={() => set("experience", x.value)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                value.experience === x.value
                  ? "border-volt bg-volt/15 text-volt"
                  : "border-line bg-surface-2 text-muted hover:border-line-2"
              }`}
            >
              {x.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 field">
        <label className="label">Main discipline</label>
        <div className="flex flex-wrap gap-2">
          {disciplines.map((x) => (
            <button
              key={x.value}
              type="button"
              onClick={() => set("discipline", x.value)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                value.discipline === x.value
                  ? "border-volt bg-volt/15 text-volt"
                  : "border-line bg-surface-2 text-muted hover:border-line-2"
              }`}
            >
              <span className="mr-1">{x.emoji}</span>
              {x.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 field">
        <label className="label">Why do you ride / what&apos;s your goal?</label>
        <textarea
          className="input min-h-24 resize-y"
          placeholder="e.g. I want to ride my first century, lose weight, or get faster on club rides…"
          value={value.goals}
          onChange={(e) => set("goals", e.target.value)}
        />
      </div>

      <div className="mt-8 flex justify-end">
        <button type="submit" className="btn-primary" disabled={!canContinue}>
          Continue →
        </button>
      </div>
    </form>
  );
}
