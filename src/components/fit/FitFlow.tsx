"use client";

import { useMemo, useState } from "react";
import type {
  Capture,
  Discipline,
  Experience,
  Measurements,
  Submission,
} from "@/lib/types";
import { recommend } from "@/lib/recommend";
import { createSubmission, activeBackend } from "@/lib/db";
import { ContactStep, type Contact } from "./ContactStep";
import { MeasureStep } from "./MeasureStep";
import { ReviewStep } from "./ReviewStep";
import { ResultStep } from "./ResultStep";
import { Stepper } from "./Stepper";

const STEPS = ["Your details", "Measurements", "Review", "Your kit"];

export function FitFlow() {
  const [step, setStep] = useState(0);
  const [contact, setContact] = useState<Contact>({
    full_name: "",
    email: "",
    phone: "",
    experience: "" as Experience | "",
    discipline: "" as Discipline | "",
    goals: "",
  });
  const [measurements, setMeasurements] = useState<Measurements>({});
  const [captures, setCaptures] = useState<Capture[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<Submission | null>(null);
  const [error, setError] = useState<string | null>(null);

  const recommendations = useMemo(
    () =>
      recommend(measurements, {
        discipline: contact.discipline || undefined,
        experience: contact.experience || undefined,
      }),
    [measurements, contact.discipline, contact.experience],
  );

  const captureMethod = captures.length > 0 ? "camera" : "manual";
  const confidence =
    captures.length > 0
      ? Math.round(
          captures.reduce((s, c) => s + c.confidence, 0) / captures.length,
        )
      : undefined;

  async function handleSubmit() {
    setSubmitting(true);
    setError(null);
    try {
      const saved = await createSubmission({
        full_name: contact.full_name.trim(),
        email: contact.email.trim() || undefined,
        phone: contact.phone.trim() || undefined,
        experience: contact.experience || undefined,
        discipline: contact.discipline || undefined,
        goals: contact.goals.trim() || undefined,
        capture_method: captureMethod,
        confidence,
        measurements,
        recommendations,
        captures,
      });
      setResult(saved);
      setStep(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Something went wrong saving your fit.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <Stepper steps={STEPS} current={step} />

      <div className="mt-8">
        {step === 0 && (
          <ContactStep
            value={contact}
            onChange={setContact}
            onNext={() => setStep(1)}
          />
        )}

        {step === 1 && (
          <MeasureStep
            measurements={measurements}
            setMeasurements={setMeasurements}
            captures={captures}
            setCaptures={setCaptures}
            onBack={() => setStep(0)}
            onNext={() => setStep(2)}
          />
        )}

        {step === 2 && (
          <ReviewStep
            contact={contact}
            measurements={measurements}
            captures={captures}
            recommendations={recommendations}
            captureMethod={captureMethod}
            confidence={confidence}
            submitting={submitting}
            error={error}
            backend={activeBackend()}
            onBack={() => setStep(1)}
            onSubmit={handleSubmit}
          />
        )}

        {step === 3 && result && (
          <ResultStep submission={result} backend={activeBackend()} />
        )}
      </div>
    </div>
  );
}
