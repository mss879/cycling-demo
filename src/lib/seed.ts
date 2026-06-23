import { recommend } from "./recommend";
import type { Measurements, Submission } from "./types";

// Sample submissions so the admin board looks alive during a demo when running
// on the localStorage fallback (no Supabase). Real submissions stack on top.

function make(
  partial: Omit<Submission, "recommendations"> & { measurements: Measurements },
): Submission {
  return {
    ...partial,
    recommendations: recommend(partial.measurements, {
      discipline: partial.discipline,
      experience: partial.experience,
    }),
  };
}

export const seedSubmissions: Submission[] = [
  make({
    id: "seed-0001",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    full_name: "Marcus Reyes",
    email: "marcus.reyes@example.com",
    phone: "+1 415 555 0142",
    experience: "intermediate",
    discipline: "road",
    goals: "Want to finish my first 100-mile gran fondo this summer.",
    capture_method: "manual",
    measurements: {
      foot_length: 268,
      foot_width: 102,
      hand_length: 192,
      head_circumference: 580,
      chest: 980,
      shoulders: 460,
      torso: 600,
      height: 1810,
    },
    captures: [],
    status: "reviewed",
  }),
  make({
    id: "seed-0002",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    full_name: "Priya Anand",
    email: "priya.anand@example.com",
    phone: "+44 7700 900321",
    experience: "beginner",
    discipline: "commute",
    goals: "New to cycling, commuting 6km each way and want to be comfy.",
    capture_method: "camera",
    confidence: 82,
    measurements: {
      foot_length: 241,
      head_circumference: 545,
      hand_length: 174,
      chest: 880,
    },
    captures: [
      {
        part: "foot",
        thumbnail: "",
        value: 241,
        metric: "Foot length",
        confidence: 82,
      },
    ],
    status: "new",
  }),
];
