"use client";

import { useEffect, useState } from "react";
import type { Submission, SubmissionStatus } from "@/lib/types";
import {
  activeBackend,
  listSubmissions,
  updateStatus,
  type Backend,
} from "@/lib/db";
import { SubmissionDetail } from "./SubmissionDetail";

const PASSCODE = process.env.NEXT_PUBLIC_ADMIN_PASSCODE || "cycling2026";
const SS_KEY = "cadence_admin_ok";

const STATUS_META: Record<SubmissionStatus, { label: string; cls: string }> = {
  new: { label: "New", cls: "bg-cyan/15 text-cyan" },
  reviewed: { label: "Reviewed", cls: "bg-amber/15 text-amber" },
  contacted: { label: "Contacted", cls: "bg-volt/15 text-volt" },
  fitted: { label: "Fitted", cls: "bg-fg/10 text-fg" },
};

export function AdminDashboard() {
  const [unlocked, setUnlocked] = useState(false);
  const [pass, setPass] = useState("");
  const [passError, setPassError] = useState(false);

  const [rows, setRows] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [backend] = useState<Backend>(() =>
    typeof window !== "undefined" ? activeBackend() : "local",
  );

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(SS_KEY) === "1"
    ) {
      setUnlocked(true);
    }
  }, []);

  async function refresh() {
    setLoading(true);
    try {
      const data = await listSubmissions();
      setRows(data);
      setSelectedId((prev) => prev ?? data[0]?.id ?? null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (unlocked) refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unlocked]);

  function tryUnlock(e: React.FormEvent) {
    e.preventDefault();
    if (pass === PASSCODE) {
      window.sessionStorage.setItem(SS_KEY, "1");
      setUnlocked(true);
    } else {
      setPassError(true);
    }
  }

  async function onStatusChange(id: string, status: SubmissionStatus) {
    await updateStatus(id, status);
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));
  }

  /* ------------------------------ gate ----------------------------------- */
  if (!unlocked) {
    return (
      <div className="mx-auto mt-16 max-w-sm">
        <form onSubmit={tryUnlock} className="card p-7">
          <span className="text-3xl">🔒</span>
          <h1 className="mt-3 text-xl font-bold">Coach / Admin access</h1>
          <p className="mt-1 text-sm text-muted">
            Demo gate — the passcode lives in your{" "}
            <code className="text-faint">.env.local</code>.
          </p>
          <input
            type="password"
            className="input mt-5"
            placeholder="Passcode"
            value={pass}
            onChange={(e) => {
              setPass(e.target.value);
              setPassError(false);
            }}
            autoFocus
          />
          {passError && (
            <p className="mt-2 text-sm text-rose">Incorrect passcode.</p>
          )}
          <button className="btn-primary mt-4 w-full">Unlock</button>
          <p className="mt-3 text-center text-xs text-faint">
            Default for this prototype: <code>cycling2026</code>
          </p>
        </form>
      </div>
    );
  }

  /* ---------------------------- dashboard --------------------------------- */
  const selected = rows.find((r) => r.id === selectedId) ?? null;
  const stats = {
    total: rows.length,
    fresh: rows.filter((r) => r.status === "new").length,
    camera: rows.filter((r) => r.capture_method === "camera").length,
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Fitting submissions</h1>
          <p className="text-sm text-muted">
            Everything clients submit lands here in real time.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="chip">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                backend === "supabase" ? "bg-volt" : "bg-amber"
              }`}
            />
            {backend === "supabase" ? "Supabase" : "Local store"}
          </span>
          <button onClick={refresh} className="btn-ghost btn-sm">
            ↻ Refresh
          </button>
        </div>
      </div>

      {/* stats */}
      <div className="mt-5 grid grid-cols-3 gap-3">
        <StatCard label="Total submissions" value={stats.total} />
        <StatCard label="Awaiting review" value={stats.fresh} accent />
        <StatCard label="Camera scans" value={stats.camera} />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        {/* list */}
        <div className="card overflow-hidden">
          <div className="border-b border-line px-4 py-3 text-xs font-semibold uppercase tracking-wide text-faint">
            {loading ? "Loading…" : `${rows.length} record${rows.length === 1 ? "" : "s"}`}
          </div>
          <ul className="max-h-[70vh] divide-y divide-line overflow-y-auto">
            {rows.map((r) => {
              const meta = STATUS_META[r.status];
              const active = r.id === selectedId;
              return (
                <li key={r.id}>
                  <button
                    onClick={() => setSelectedId(r.id)}
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left transition ${
                      active ? "bg-surface-2" : "hover:bg-surface-2/50"
                    }`}
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink-2 text-sm font-bold">
                      {r.full_name.charAt(0).toUpperCase()}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate text-sm font-semibold">
                          {r.full_name}
                        </span>
                        {r.capture_method === "camera" && (
                          <span title="camera scan">📸</span>
                        )}
                      </span>
                      <span className="block truncate text-xs text-faint">
                        {r.discipline ?? "—"} · {formatDate(r.created_at)}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${meta.cls}`}
                    >
                      {meta.label}
                    </span>
                  </button>
                </li>
              );
            })}
            {!loading && rows.length === 0 && (
              <li className="px-4 py-10 text-center text-sm text-muted">
                No submissions yet. Complete a fitting to see it here.
              </li>
            )}
          </ul>
        </div>

        {/* detail */}
        <div>
          {selected ? (
            <SubmissionDetail
              submission={selected}
              statusMeta={STATUS_META}
              onStatusChange={onStatusChange}
            />
          ) : (
            <div className="card grid h-full min-h-64 place-items-center p-8 text-center text-sm text-muted">
              Select a submission to view the full fit profile.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: boolean;
}) {
  return (
    <div className="card p-4">
      <p className="text-xs text-faint">{label}</p>
      <p
        className={`mt-1 font-display text-3xl font-extrabold ${
          accent ? "text-volt" : "text-fg"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
