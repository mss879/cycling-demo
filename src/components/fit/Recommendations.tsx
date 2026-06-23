import type { Recommendation } from "@/lib/types";

export function Recommendations({
  items,
  compact,
}: {
  items: Recommendation[];
  compact?: boolean;
}) {
  if (items.length === 0) {
    return (
      <p className="rounded-xl border border-line bg-ink-2/50 p-4 text-sm text-muted">
        Add a few measurements to see personalised recommendations.
      </p>
    );
  }
  return (
    <div className={`grid gap-3 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2"}`}>
      {items.map((r, i) => (
        <div
          key={`${r.category}-${i}`}
          className="card flex flex-col p-4 transition hover:border-line-2"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface-2 text-lg">
                {r.emoji}
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-faint">
                  {r.category}
                </p>
                <p className="text-sm font-bold">{r.product}</p>
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-volt/15 px-2.5 py-1 text-xs font-bold text-volt">
              {r.size}
            </span>
          </div>
          {!compact && (
            <p className="mt-3 text-sm text-muted">{r.reason}</p>
          )}
          <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
            <span className="text-xs text-faint">{r.basis}</span>
            <span className="text-sm font-semibold">{r.price}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
