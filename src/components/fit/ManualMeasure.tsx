"use client";

import { useEffect, useState } from "react";
import type { Measurements } from "@/lib/types";
import { FIELDS, GROUPS } from "./fields";

// Inputs are in centimetres for human friendliness; we store millimetres.
function mmToCm(mm?: number): string {
  return typeof mm === "number" ? String(+(mm / 10).toFixed(1)) : "";
}

export function ManualMeasure({
  value,
  onChange,
}: {
  value: Measurements;
  onChange: (m: Measurements) => void;
}) {
  // Local raw text per field so half-typed values (e.g. "26.") don't fight us.
  const [raw, setRaw] = useState<Record<string, string>>(() =>
    Object.fromEntries(FIELDS.map((f) => [f.key, mmToCm(value[f.key])])),
  );

  // If a field gets populated externally (e.g. by the camera tab), reflect it.
  useEffect(() => {
    setRaw((prev) => {
      const next = { ...prev };
      for (const f of FIELDS) {
        const incoming = mmToCm(value[f.key]);
        const prevMm = prev[f.key] ? Math.round(parseFloat(prev[f.key]) * 10) : undefined;
        if (value[f.key] !== prevMm) next[f.key] = incoming;
      }
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  function setField(key: string, text: string) {
    setRaw((r) => ({ ...r, [key]: text }));
    const cm = parseFloat(text);
    const next = { ...value };
    if (text.trim() === "" || Number.isNaN(cm)) {
      delete next[key as keyof Measurements];
    } else {
      next[key as keyof Measurements] = Math.round(cm * 10);
    }
    onChange(next);
  }

  return (
    <div>
      <div className="flex items-start gap-3 rounded-xl border border-line bg-ink-2/50 p-4">
        <span className="text-lg">💡</span>
        <p className="text-sm text-muted">
          Measure in <span className="font-semibold text-fg">centimetres</span>{" "}
          with a soft tape. Round to the nearest millimetre. Don&apos;t worry
          about filling every field — enter what you can.
        </p>
      </div>

      {GROUPS.map((group) => {
        const fields = FIELDS.filter((f) => f.group === group);
        if (fields.length === 0) return null;
        return (
          <div key={group} className="mt-6">
            <h3 className="eyebrow text-faint">{group}</h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {fields.map((f) => (
                <div key={f.key} className="field">
                  <label className="label flex items-center gap-1.5">
                    <span>{f.emoji}</span>
                    {f.label}
                    {f.optional && (
                      <span className="text-faint normal-case">(optional)</span>
                    )}
                  </label>
                  <div className="relative">
                    <input
                      inputMode="decimal"
                      className="input pr-12"
                      placeholder="0.0"
                      value={raw[f.key] ?? ""}
                      onChange={(e) => setField(f.key, e.target.value)}
                    />
                    <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-faint">
                      cm
                    </span>
                  </div>
                  <span className="text-xs text-faint">{f.hint}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
