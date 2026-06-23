// Shared domain types for the cycling fitting prototype.

export type Experience = "beginner" | "intermediate" | "advanced" | "racer";
export type Discipline = "road" | "gravel" | "mtb" | "commute" | "track";
export type CaptureMethod = "manual" | "camera";
export type SubmissionStatus = "new" | "reviewed" | "contacted" | "fitted";

// All lengths in millimetres unless the key says otherwise.
export interface Measurements {
  foot_length?: number;
  foot_width?: number;
  hand_length?: number;
  hand_width?: number;
  head_circumference?: number;
  chest?: number; // circumference
  shoulders?: number; // width
  torso?: number; // length
  height?: number; // optional, used for frame sizing
  inseam?: number; // optional
}

export type MeasurementKey = keyof Measurements;

export interface Recommendation {
  category: string; // e.g. "Cycling Shoes"
  product: string; // e.g. "Veloce Carbon Road Shoe"
  size: string; // e.g. "EU 42"
  reason: string; // human-readable why
  basis: string; // which measurement drove it
  price: string; // display price
  emoji: string;
}

export interface Capture {
  part: "foot" | "head" | "hand";
  thumbnail: string; // small data URL
  value: number; // measured mm
  metric: string; // what was measured
  confidence: number; // 0-100
}

export interface Submission {
  id: string;
  created_at: string;
  full_name: string;
  email?: string;
  phone?: string;
  experience?: Experience;
  discipline?: Discipline;
  goals?: string;
  capture_method: CaptureMethod;
  confidence?: number;
  measurements: Measurements;
  recommendations: Recommendation[];
  captures: Capture[];
  status: SubmissionStatus;
}

// Shape used when creating a submission (server fills id / created_at).
export type NewSubmission = Omit<Submission, "id" | "created_at" | "status"> & {
  status?: SubmissionStatus;
};
