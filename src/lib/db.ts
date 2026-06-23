"use client";

import { getSupabase, isSupabaseConfigured } from "./supabase";
import type { NewSubmission, Submission, SubmissionStatus } from "./types";
import { seedSubmissions } from "./seed";

const LS_KEY = "cycling_submissions_v1";

export type Backend = "supabase" | "local";

export function activeBackend(): Backend {
  return isSupabaseConfigured ? "supabase" : "local";
}

/* ----------------------------- local storage ----------------------------- */

function readLocal(): Submission[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LS_KEY);
    if (!raw) {
      // First run: seed a couple of sample submissions so the admin board
      // isn't empty during a demo. Real submissions stack on top of these.
      window.localStorage.setItem(LS_KEY, JSON.stringify(seedSubmissions));
      return seedSubmissions;
    }
    return JSON.parse(raw) as Submission[];
  } catch {
    return [];
  }
}

function writeLocal(rows: Submission[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(LS_KEY, JSON.stringify(rows));
}

/* --------------------------------- API ----------------------------------- */

export async function createSubmission(input: NewSubmission): Promise<Submission> {
  const supabase = getSupabase();

  if (supabase) {
    const { data, error } = await supabase
      .from("submissions")
      .insert({
        full_name: input.full_name,
        email: input.email,
        phone: input.phone,
        experience: input.experience,
        discipline: input.discipline,
        goals: input.goals,
        capture_method: input.capture_method,
        confidence: input.confidence,
        measurements: input.measurements,
        recommendations: input.recommendations,
        captures: input.captures,
        status: input.status ?? "new",
      })
      .select()
      .single();
    if (error) throw error;
    return data as Submission;
  }

  // localStorage fallback
  const row: Submission = {
    ...input,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    status: input.status ?? "new",
  };
  const rows = readLocal();
  rows.unshift(row);
  writeLocal(rows);
  return row;
}

export async function listSubmissions(): Promise<Submission[]> {
  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("submissions")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as Submission[];
  }
  return readLocal();
}

export async function updateStatus(
  id: string,
  status: SubmissionStatus,
): Promise<void> {
  const supabase = getSupabase();
  if (supabase) {
    const { error } = await supabase
      .from("submissions")
      .update({ status })
      .eq("id", id);
    if (error) throw error;
    return;
  }
  const rows = readLocal();
  const idx = rows.findIndex((r) => r.id === id);
  if (idx >= 0) {
    rows[idx].status = status;
    writeLocal(rows);
  }
}

export function clearLocal() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(LS_KEY);
}
