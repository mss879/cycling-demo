"use client";

import { useState } from "react";
import type { Submission, SubmissionStatus } from "@/lib/types";
import { MeasurementSummary } from "@/components/fit/MeasurementSummary";
import { Recommendations } from "@/components/fit/Recommendations";

const STATUS_ORDER: SubmissionStatus[] = [
  "new",
  "reviewed",
  "contacted",
  "fitted",
];

export function SubmissionDetail({
  submission,
  statusMeta,
  onStatusChange,
}: {
  submission: Submission;
  statusMeta: Record<SubmissionStatus, { label: string; cls: string }>;
  onStatusChange: (id: string, status: SubmissionStatus) => void;
}) {
  const [showJson, setShowJson] = useState(false);
  const s = submission;

  return (
    <div className="card p-6">
      {/* header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">{s.full_name}</h2>
          <p className="text-sm text-faint">
            {new Date(s.created_at).toLocaleString()} · ID{" "}
            <span className="font-mono">{s.id.slice(0, 8)}</span>
          </p>
        </div>
        <span className="text-2xl">
          {s.capture_method === "camera" ? "📸" : "⌨️"}
        </span>
      </div>

      {/* contact chips */}
      <div className="mt-4 flex flex-wrap gap-2">
        {s.email && <a href={`mailto:${s.email}`} className="chip hover:text-fg">✉️ {s.email}</a>}
        {s.phone && <a href={`tel:${s.phone}`} className="chip hover:text-fg">📞 {s.phone}</a>}
        {s.experience && <span className="chip capitalize">🏅 {s.experience}</span>}
        {s.discipline && <span className="chip capitalize">🚲 {s.discipline}</span>}
        {s.confidence != null && (
          <span className="chip">🎯 ~{s.confidence}% scan confidence</span>
        )}
      </div>

      {/* status workflow */}
      <div className="mt-5">
        <p className="label">Status</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {STATUS_ORDER.map((st) => {
            const active = s.status === st;
            const meta = statusMeta[st];
            return (
              <button
                key={st}
                onClick={() => onStatusChange(s.id, st)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? meta.cls + " ring-1 ring-current"
                    : "bg-surface-2 text-faint hover:text-fg"
                }`}
              >
                {meta.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* goals */}
      {s.goals && (
        <div className="mt-5 rounded-xl border border-line bg-ink-2/50 p-3">
          <p className="label">Goals</p>
          <p className="mt-1 text-sm">{s.goals}</p>
        </div>
      )}

      {/* measurements */}
      <div className="mt-5">
        <p className="label">Measurements</p>
        <div className="mt-2">
          <MeasurementSummary measurements={s.measurements} />
        </div>
      </div>

      {/* captures */}
      {s.captures.some((c) => c.thumbnail) && (
        <div className="mt-5">
          <p className="label">Camera scans (beta)</p>
          <div className="mt-2 flex flex-wrap gap-3">
            {s.captures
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
                    {(c.value / 10).toFixed(1)} cm · {c.confidence}%
                  </figcaption>
                </figure>
              ))}
          </div>
        </div>
      )}

      {/* recommendations */}
      <div className="mt-5">
        <p className="label">Recommended kit</p>
        <div className="mt-2">
          <Recommendations items={s.recommendations} compact />
        </div>
      </div>

      {/* raw record */}
      <div className="mt-5">
        <button
          onClick={() => setShowJson((v) => !v)}
          className="text-xs font-semibold text-faint hover:text-fg"
        >
          {showJson ? "▾ Hide" : "▸ Show"} raw record (backend payload)
        </button>
        {showJson && (
          <pre className="mt-2 max-h-72 overflow-auto rounded-xl border border-line bg-ink-2 p-3 text-[11px] leading-relaxed text-muted">
            {JSON.stringify(redactThumbnails(s), null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
}

// Thumbnails are long data URLs — trim them so the JSON stays readable.
function redactThumbnails(s: Submission) {
  return {
    ...s,
    captures: s.captures.map((c) => ({
      ...c,
      thumbnail: c.thumbnail ? `data:image/jpeg;base64,…(${c.thumbnail.length} chars)` : "",
    })),
  };
}
