"use client";

import type {
  Capture,
  CaptureMethod,
  Measurements,
  Recommendation,
} from "@/lib/types";
import type { Contact } from "./ContactStep";
import { MeasurementSummary } from "./MeasurementSummary";
import { Recommendations } from "./Recommendations";
import type { Backend } from "@/lib/db";

export function ReviewStep({
  contact,
  measurements,
  captures,
  recommendations,
  captureMethod,
  confidence,
  submitting,
  error,
  backend,
  onBack,
  onSubmit,
}: {
  contact: Contact;
  measurements: Measurements;
  captures: Capture[];
  recommendations: Recommendation[];
  captureMethod: CaptureMethod;
  confidence?: number;
  submitting: boolean;
  error: string | null;
  backend: Backend;
  onBack: () => void;
  onSubmit: () => void;
}) {
  return (
    <div className="space-y-4">
      {/* contact */}
      <section className="card p-6">
        <h2 className="text-lg font-bold">Review your details</h2>
        <div className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          <Row label="Name" value={contact.full_name || "—"} />
          <Row label="Email" value={contact.email || "—"} />
          <Row label="Phone" value={contact.phone || "—"} />
          <Row label="Experience" value={contact.experience || "—"} cap />
          <Row label="Discipline" value={contact.discipline || "—"} cap />
          <Row
            label="Capture method"
            value={captureMethod === "camera" ? "Camera scan (beta)" : "Manual"}
          />
        </div>
        {contact.goals && (
          <div className="mt-3 rounded-xl border border-line bg-ink-2/50 p-3">
            <p className="text-xs text-faint">Goals</p>
            <p className="mt-0.5 text-sm">{contact.goals}</p>
          </div>
        )}
      </section>

      {/* measurements */}
      <section className="card p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Measurements</h2>
          {confidence != null && (
            <span className="chip">scan confidence ~{confidence}%</span>
          )}
        </div>
        <div className="mt-4">
          <MeasurementSummary measurements={measurements} />
        </div>
        {captures.some((c) => c.thumbnail) && (
          <div className="mt-4 flex flex-wrap gap-3">
            {captures
              .filter((c) => c.thumbnail)
              .map((c) => (
                <figure key={c.part} className="w-28">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.thumbnail}
                    alt={`${c.part} scan`}
                    className="h-28 w-28 rounded-xl border border-line object-cover"
                  />
                  <figcaption className="mt-1 text-center text-[11px] text-faint">
                    {c.metric}: {(c.value / 10).toFixed(1)} cm
                  </figcaption>
                </figure>
              ))}
          </div>
        )}
      </section>

      {/* recommendations preview */}
      <section className="card p-6">
        <h2 className="text-lg font-bold">Your recommended kit</h2>
        <p className="mt-1 text-sm text-muted">
          Based on your measurements and goals.
        </p>
        <div className="mt-4">
          <Recommendations items={recommendations} compact />
        </div>
      </section>

      {error && (
        <p className="rounded-xl border border-rose/40 bg-rose/10 p-3 text-sm text-rose">
          {error}
        </p>
      )}

      <div className="flex items-center justify-between gap-3">
        <button onClick={onBack} className="btn-ghost" disabled={submitting}>
          ← Back
        </button>
        <div className="flex items-center gap-3">
          <span className="chip">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                backend === "supabase" ? "bg-volt" : "bg-amber"
              }`}
            />
            {backend === "supabase" ? "Supabase" : "Local store"}
          </span>
          <button
            onClick={onSubmit}
            className="btn-primary"
            disabled={submitting}
          >
            {submitting ? "Submitting…" : "Submit fitting"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  cap,
}: {
  label: string;
  value: string;
  cap?: boolean;
}) {
  return (
    <div className="flex justify-between gap-3 border-b border-line/60 pb-2">
      <span className="text-sm text-faint">{label}</span>
      <span className={`text-sm font-medium ${cap ? "capitalize" : ""}`}>
        {value}
      </span>
    </div>
  );
}
