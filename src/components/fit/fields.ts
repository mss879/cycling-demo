import type { MeasurementKey } from "@/lib/types";

export interface FieldDef {
  key: MeasurementKey;
  label: string;
  hint: string;
  emoji: string;
  group: "Upper body" | "Extremities" | "Sizing";
  optional?: boolean;
}

// All values are stored in millimetres but entered/shown in centimetres.
export const FIELDS: FieldDef[] = [
  {
    key: "chest",
    label: "Chest",
    hint: "Around the fullest part",
    emoji: "🫁",
    group: "Upper body",
  },
  {
    key: "shoulders",
    label: "Shoulder width",
    hint: "Bony point to bony point",
    emoji: "📏",
    group: "Upper body",
  },
  {
    key: "torso",
    label: "Torso length",
    hint: "Base of neck to hip",
    emoji: "🧍",
    group: "Upper body",
  },
  {
    key: "foot_length",
    label: "Foot length",
    hint: "Heel to longest toe",
    emoji: "🦶",
    group: "Extremities",
  },
  {
    key: "foot_width",
    label: "Foot width",
    hint: "Widest part of forefoot",
    emoji: "🦶",
    group: "Extremities",
    optional: true,
  },
  {
    key: "hand_length",
    label: "Hand length",
    hint: "Wrist crease to fingertip",
    emoji: "✋",
    group: "Extremities",
  },
  {
    key: "head_circumference",
    label: "Head circumference",
    hint: "Around forehead",
    emoji: "🧠",
    group: "Extremities",
  },
  {
    key: "height",
    label: "Height",
    hint: "For frame sizing (optional)",
    emoji: "📐",
    group: "Sizing",
    optional: true,
  },
];

export const FIELD_BY_KEY: Record<string, FieldDef> = Object.fromEntries(
  FIELDS.map((f) => [f.key, f]),
);

export const GROUPS = ["Upper body", "Extremities", "Sizing"] as const;
