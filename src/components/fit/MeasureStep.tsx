"use client";

import { useState } from "react";
import type { Capture, Measurements } from "@/lib/types";
import { ManualMeasure } from "./ManualMeasure";
import { CameraCapture } from "./CameraCapture";

type Tab = "manual" | "camera";

export function MeasureStep({
  measurements,
  setMeasurements,
  captures,
  setCaptures,
  onBack,
  onNext,
}: {
  measurements: Measurements;
  setMeasurements: (m: Measurements) => void;
  captures: Capture[];
  setCaptures: (c: Capture[]) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const [tab, setTab] = useState<Tab>("manual");

  const filledCount = Object.values(measurements).filter(
    (v) => typeof v === "number" && v > 0,
  ).length;
  const canContinue = filledCount > 0;

  return (
    <div className="card overflow-hidden">
      {/* tab bar */}
      <div className="flex gap-1 border-b border-line bg-ink-2/60 p-1.5">
        <TabButton
          active={tab === "manual"}
          onClick={() => setTab("manual")}
          label="Manual entry"
          sub="Type your measurements"
          icon="⌨️"
        />
        <TabButton
          active={tab === "camera"}
          onClick={() => setTab("camera")}
          label="Camera scan"
          sub="Measure from a photo"
          icon="📸"
          beta
        />
      </div>

      <div className="p-6 sm:p-8">
        {tab === "manual" ? (
          <ManualMeasure value={measurements} onChange={setMeasurements} />
        ) : (
          <CameraCapture
            measurements={measurements}
            setMeasurements={setMeasurements}
            captures={captures}
            setCaptures={setCaptures}
          />
        )}
      </div>

      <div className="flex items-center justify-between border-t border-line px-6 py-4">
        <button onClick={onBack} className="btn-ghost btn-sm">
          ← Back
        </button>
        <div className="flex items-center gap-3">
          <span className="text-xs text-faint">
            {filledCount} measurement{filledCount === 1 ? "" : "s"} captured
          </span>
          <button
            onClick={onNext}
            className="btn-primary"
            disabled={!canContinue}
          >
            Review →
          </button>
        </div>
      </div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  label,
  sub,
  icon,
  beta,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  sub: string;
  icon: string;
  beta?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-1 items-center gap-3 rounded-xl px-4 py-3 text-left transition ${
        active ? "bg-surface shadow-sm" : "hover:bg-surface/50"
      }`}
    >
      <span className="text-xl">{icon}</span>
      <span className="min-w-0">
        <span className="flex items-center gap-2">
          <span
            className={`text-sm font-semibold ${
              active ? "text-fg" : "text-muted"
            }`}
          >
            {label}
          </span>
          {beta && (
            <span className="rounded-full bg-cyan/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-cyan">
              Beta
            </span>
          )}
        </span>
        <span className="block truncate text-xs text-faint">{sub}</span>
      </span>
    </button>
  );
}
