import type { Measurements } from "@/lib/types";
import { FIELD_BY_KEY } from "./fields";

export function MeasurementSummary({
  measurements,
}: {
  measurements: Measurements;
}) {
  const entries = (Object.entries(measurements) as [keyof Measurements, number][])
    .filter(([, v]) => typeof v === "number" && v > 0);

  if (entries.length === 0) {
    return <p className="text-sm text-muted">No measurements captured.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {entries.map(([key, mm]) => {
        const def = FIELD_BY_KEY[key];
        return (
          <div
            key={key}
            className="rounded-xl border border-line bg-ink-2/50 px-3 py-2"
          >
            <p className="flex items-center gap-1 text-xs text-faint">
              <span>{def?.emoji ?? "•"}</span>
              {def?.label ?? key}
            </p>
            <p className="font-display text-base font-bold">
              {(mm / 10).toFixed(1)}{" "}
              <span className="text-xs font-normal text-faint">cm</span>
            </p>
          </div>
        );
      })}
    </div>
  );
}
