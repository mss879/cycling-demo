"use client";

import Link from "next/link";
import type { Submission } from "@/lib/types";
import type { Backend } from "@/lib/db";
import { Recommendations } from "./Recommendations";
import { MeasurementSummary } from "./MeasurementSummary";

export function ResultStep({
  submission,
  backend,
}: {
  submission: Submission;
  backend: Backend;
}) {
  return (
    <div className="space-y-5">
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-br from-volt/15 to-cyan/10 p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-volt text-2xl text-ink">
              ✓
            </span>
            <div>
              <h2 className="text-2xl font-bold">You&apos;re all set, {submission.full_name.split(" ")[0]}!</h2>
              <p className="text-sm text-muted">
                Your fitting was submitted and saved to the{" "}
                {backend === "supabase" ? "Supabase database" : "local store"}.
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
            <span className="chip font-mono">ID: {submission.id.slice(0, 8)}</span>
            <span className="chip">
              {submission.capture_method === "camera"
                ? "📸 Camera scan"
                : "⌨️ Manual"}
            </span>
            {submission.confidence != null && (
              <span className="chip">~{submission.confidence}% confidence</span>
            )}
            <span className="chip">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  backend === "supabase" ? "bg-volt" : "bg-amber"
                }`}
              />
              {backend === "supabase" ? "Persisted to Supabase" : "Saved locally"}
            </span>
          </div>
        </div>
      </div>

      <section className="card p-6">
        <h3 className="text-lg font-bold">Your recommended kit</h3>
        <div className="mt-4">
          <Recommendations items={submission.recommendations} />
        </div>
      </section>

      <section className="card p-6">
        <h3 className="text-lg font-bold">Your measurements</h3>
        <div className="mt-4">
          <MeasurementSummary measurements={submission.measurements} />
        </div>
      </section>

      <div className="card flex flex-col items-start justify-between gap-3 p-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-semibold">A coach will review your profile.</p>
          <p className="text-sm text-muted">
            Want to see what they see? Open the admin board.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin" className="btn-ghost">
            View admin board →
          </Link>
          <Link href="/fit" className="btn-primary">
            New fitting
          </Link>
        </div>
      </div>
    </div>
  );
}
