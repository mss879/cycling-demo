"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Capture, MeasurementKey, Measurements } from "@/lib/types";
import {
  confidenceFor,
  distance,
  scaleFromCard,
  snapToEdge,
  toMm,
  type Point,
} from "@/lib/measure";

type Part = "foot" | "head" | "hand";
type Stage = "choose" | "capture" | "measure";

interface PartDef {
  key: Part;
  label: string;
  emoji: string;
  metric: string;
  store: MeasurementKey;
  guide: string;
  /** convert measured mm before storing (e.g. head width -> circumference) */
  convert?: (mm: number) => number;
}

const PARTS: PartDef[] = [
  {
    key: "foot",
    label: "Foot",
    emoji: "🦶",
    metric: "Foot length",
    store: "foot_length",
    guide: "Foot flat on the floor, bank card beside the heel, shoot straight down.",
  },
  {
    key: "hand",
    label: "Hand",
    emoji: "✋",
    metric: "Hand length",
    store: "hand_length",
    guide: "Hand flat with fingers together, bank card beside the wrist.",
  },
  {
    key: "head",
    label: "Head",
    emoji: "🧠",
    metric: "Head width → circumference",
    store: "head_circumference",
    guide: "Face the camera straight-on, hold a bank card flat against your forehead.",
    // head breadth → circumference, anthropometric ratio ≈ 3.3
    convert: (mm) => Math.round(mm * 3.3),
  },
];

const MAX_W = 720;

export function CameraCapture({
  measurements,
  setMeasurements,
  captures,
  setCaptures,
}: {
  measurements: Measurements;
  setMeasurements: (m: Measurements) => void;
  captures: Capture[];
  setCaptures: (c: Capture[]) => void;
}) {
  const [stage, setStage] = useState<Stage>("choose");
  const [part, setPart] = useState<PartDef | null>(null);
  const [dims, setDims] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [cameraError, setCameraError] = useState<string | null>(null);

  // measurement points (in canvas pixel space)
  const [cardA, setCardA] = useState<Point>({ x: 0, y: 0 });
  const [cardB, setCardB] = useState<Point>({ x: 0, y: 0 });
  const [measA, setMeasA] = useState<Point>({ x: 0, y: 0 });
  const [measB, setMeasB] = useState<Point>({ x: 0, y: 0 });
  const [drag, setDrag] = useState<null | "cardA" | "cardB" | "measA" | "measB">(
    null,
  );

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const capturedRef = useRef<HTMLCanvasElement | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const imageDataRef = useRef<ImageData | null>(null);

  const doneParts = new Set(captures.map((c) => c.part));

  /* ----------------------------- camera setup ---------------------------- */
  function stopStream() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }

  useEffect(() => () => stopStream(), []);

  // Paint the captured photo onto the visible canvas once the measure stage
  // has mounted it.
  useEffect(() => {
    if (stage !== "measure") return;
    const vis = canvasRef.current;
    const off = capturedRef.current;
    if (!vis || !off) return;
    vis.width = off.width;
    vis.height = off.height;
    vis.getContext("2d")?.drawImage(off, 0, 0);
  }, [stage, dims]);

  async function startCamera(p: PartDef) {
    setPart(p);
    setCameraError(null);
    setStage("capture");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 } },
        audio: false,
      });
      streamRef.current = stream;
      // wait a tick for the video element to mount
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      });
    } catch {
      setCameraError(
        "Camera unavailable (needs https or permission). You can upload a photo instead.",
      );
    }
  }

  function drawToCanvas(source: HTMLVideoElement | HTMLImageElement, sw: number, sh: number) {
    const w = Math.min(sw, MAX_W);
    const h = Math.round((w / sw) * sh);
    // Draw to an OFFSCREEN canvas — the visible <canvas> only mounts in the
    // measure stage, so we paint it from here via an effect after we switch.
    const off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    const ctx = off.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(source, 0, 0, w, h);
    imageDataRef.current = ctx.getImageData(0, 0, w, h);
    capturedRef.current = off;
    setDims({ w, h });
    // sensible default placements
    setCardA({ x: w * 0.12, y: h * 0.8 });
    setCardB({ x: w * 0.12 + Math.min(w * 0.4, 220), y: h * 0.8 });
    setMeasA({ x: w * 0.5, y: h * 0.2 });
    setMeasB({ x: w * 0.5, y: h * 0.78 });
    setStage("measure");
  }

  function capturePhoto() {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    drawToCanvas(video, video.videoWidth, video.videoHeight);
    stopStream();
  }

  function onUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      stopStream();
      drawToCanvas(img, img.naturalWidth, img.naturalHeight);
    };
    img.src = URL.createObjectURL(file);
  }

  /* ---------------------------- interaction ------------------------------ */
  function toLocal(e: React.PointerEvent): Point {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    const sx = dims.w / rect.width;
    const sy = dims.h / rect.height;
    return {
      x: Math.max(0, Math.min(dims.w, (e.clientX - rect.left) * sx)),
      y: Math.max(0, Math.min(dims.h, (e.clientY - rect.top) * sy)),
    };
  }

  function onPointerDown(id: typeof drag, e: React.PointerEvent) {
    e.preventDefault();
    setDrag(id);
    svgRef.current?.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!drag) return;
    const p = toLocal(e);
    if (drag === "cardA") setCardA(p);
    else if (drag === "cardB") setCardB(p);
    else if (drag === "measA") setMeasA(p);
    else setMeasB(p);
  }

  function onPointerUp(e: React.PointerEvent) {
    if (drag) svgRef.current?.releasePointerCapture(e.pointerId);
    setDrag(null);
  }

  function autoSnap() {
    const img = imageDataRef.current;
    if (!img) return;
    setCardA((p) => snapToEdge(img, p));
    setCardB((p) => snapToEdge(img, p));
    setMeasA((p) => snapToEdge(img, p));
    setMeasB((p) => snapToEdge(img, p));
  }

  /* --------------------------- derived values ---------------------------- */
  const { mmPerPx, valueMm, displayMm, confidence } = useMemo(() => {
    const cardPx = distance(cardA, cardB);
    const mmPerPx = scaleFromCard(cardPx);
    const measPx = distance(measA, measB);
    const rawMm = toMm(measPx, mmPerPx);
    const displayMm = part?.convert ? part.convert(rawMm) : rawMm;
    const img = imageDataRef.current;
    let conf = img ? confidenceFor(img, measA, measB) : 60;
    if (cardPx < 40) conf = Math.min(conf, 45); // card too small to scale well
    return { mmPerPx, valueMm: rawMm, displayMm, confidence: conf };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardA, cardB, measA, measB, part, dims]);

  function makeThumbnail(): string {
    const canvas = capturedRef.current;
    if (!canvas) return "";
    const scale = Math.min(1, 320 / canvas.width);
    const c = document.createElement("canvas");
    c.width = Math.round(canvas.width * scale);
    c.height = Math.round(canvas.height * scale);
    const ctx = c.getContext("2d");
    if (!ctx) return "";
    ctx.drawImage(canvas, 0, 0, c.width, c.height);
    // annotate the measure line
    ctx.strokeStyle = "#c2f73f";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(measA.x * scale, measA.y * scale);
    ctx.lineTo(measB.x * scale, measB.y * scale);
    ctx.stroke();
    ctx.strokeStyle = "#50d8ff";
    ctx.beginPath();
    ctx.moveTo(cardA.x * scale, cardA.y * scale);
    ctx.lineTo(cardB.x * scale, cardB.y * scale);
    ctx.stroke();
    return c.toDataURL("image/jpeg", 0.6);
  }

  function saveMeasurement() {
    if (!part || displayMm <= 0) return;
    const value = Math.round(displayMm);
    setMeasurements({ ...measurements, [part.store]: value });
    const capture: Capture = {
      part: part.key,
      thumbnail: makeThumbnail(),
      value,
      metric: part.metric,
      confidence,
    };
    setCaptures([...captures.filter((c) => c.part !== part.key), capture]);
    setStage("choose");
    setPart(null);
  }

  /* -------------------------------- views -------------------------------- */
  if (stage === "choose") {
    return (
      <div>
        <BetaBanner />
        <h3 className="mt-5 text-lg font-bold">What are we measuring?</h3>
        <p className="mt-1 text-sm text-muted">
          Pick a body part. You can scan several — each adds to your fit profile.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {PARTS.map((p) => {
            const done = doneParts.has(p.key);
            const cap = captures.find((c) => c.part === p.key);
            return (
              <button
                key={p.key}
                onClick={() => startCamera(p)}
                className={`card relative p-5 text-left transition hover:border-line-2 ${
                  done ? "ring-1 ring-volt/40" : ""
                }`}
              >
                {done && (
                  <span className="absolute right-3 top-3 rounded-full bg-volt/15 px-2 py-0.5 text-[10px] font-bold text-volt">
                    ✓ {cap ? (cap.value / 10).toFixed(1) + " cm" : "done"}
                  </span>
                )}
                <span className="text-3xl">{p.emoji}</span>
                <p className="mt-3 font-semibold">{p.label}</p>
                <p className="text-xs text-faint">{p.metric}</p>
              </button>
            );
          })}
        </div>

        {captures.length > 0 && (
          <p className="mt-5 rounded-xl border border-volt/30 bg-volt/5 p-3 text-sm text-volt">
            {captures.length} scan{captures.length > 1 ? "s" : ""} saved into
            your measurements. Switch to <b>Manual entry</b> anytime to fine-tune.
          </p>
        )}
      </div>
    );
  }

  if (stage === "capture") {
    return (
      <div>
        <BetaBanner />
        <div className="mt-4 flex items-center justify-between">
          <h3 className="text-lg font-bold">
            {part?.emoji} Capture your {part?.label.toLowerCase()}
          </h3>
          <button
            onClick={() => {
              stopStream();
              setStage("choose");
            }}
            className="btn-ghost btn-sm"
          >
            Cancel
          </button>
        </div>
        <p className="mt-1 text-sm text-muted">{part?.guide}</p>

        <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-black">
          {cameraError ? (
            <div className="grid aspect-video place-items-center p-6 text-center text-sm text-muted">
              {cameraError}
            </div>
          ) : (
            <div className="relative">
              <video
                ref={videoRef}
                playsInline
                muted
                className="aspect-video w-full object-cover"
              />
              {/* card placement hint */}
              <div className="pointer-events-none absolute inset-0 grid place-items-center">
                <div className="rounded-lg border-2 border-dashed border-cyan/70 px-3 py-6 text-[11px] font-semibold text-cyan">
                  put bank card in frame
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {!cameraError && (
            <button onClick={capturePhoto} className="btn-primary">
              📸 Capture photo
            </button>
          )}
          <label className="btn-ghost cursor-pointer">
            ⬆️ Upload photo
            <input
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={onUpload}
            />
          </label>
        </div>
        <p className="mt-3 text-xs text-faint">
          Tip: include a standard bank/credit card flat in the shot — it&apos;s
          our ruler (its long edge is exactly 85.6&nbsp;mm).
        </p>
      </div>
    );
  }

  // stage === "measure"
  return (
    <div>
      <BetaBanner />
      <div className="mt-4 flex items-center justify-between">
        <h3 className="text-lg font-bold">Align the markers</h3>
        <button onClick={() => startCamera(part!)} className="btn-ghost btn-sm">
          ↺ Retake
        </button>
      </div>
      <p className="mt-1 text-sm text-muted">
        Drag the <span className="font-semibold text-cyan">cyan</span> line onto
        the card&apos;s long edge, and the{" "}
        <span className="font-semibold text-volt">green</span> line across your{" "}
        {part?.label.toLowerCase()}.
      </p>

      <div className="mt-4 overflow-hidden rounded-2xl border border-line">
        <div className="relative select-none" style={{ touchAction: "none" }}>
          <canvas ref={canvasRef} className="block w-full" />
          {dims.w > 0 && (
            <svg
              ref={svgRef}
              viewBox={`0 0 ${dims.w} ${dims.h}`}
              className="absolute inset-0 h-full w-full"
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerLeave={onPointerUp}
            >
              <Segment a={cardA} b={cardB} color="var(--color-cyan)" label="card" />
              <Segment
                a={measA}
                b={measB}
                color="var(--color-volt)"
                label={part?.label}
              />
              <Handle p={cardA} color="var(--color-cyan)" onDown={(e) => onPointerDown("cardA", e)} />
              <Handle p={cardB} color="var(--color-cyan)" onDown={(e) => onPointerDown("cardB", e)} />
              <Handle p={measA} color="var(--color-volt)" onDown={(e) => onPointerDown("measA", e)} />
              <Handle p={measB} color="var(--color-volt)" onDown={(e) => onPointerDown("measB", e)} />
            </svg>
          )}
        </div>
      </div>

      {/* readout */}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Stat
          label={part?.metric ?? "Measurement"}
          value={`${(displayMm / 10).toFixed(1)} cm`}
          accent
        />
        <Stat
          label="Scale"
          value={mmPerPx > 0 ? `${mmPerPx.toFixed(3)} mm/px` : "—"}
        />
        <ConfidenceStat value={confidence} />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <button onClick={autoSnap} className="btn-ghost btn-sm">
          ✨ Snap to edges
        </button>
        <button
          onClick={saveMeasurement}
          className="btn-primary"
          disabled={displayMm <= 0 || mmPerPx <= 0}
        >
          Use this measurement →
        </button>
      </div>
    </div>
  );
}

/* ------------------------------- sub-views ------------------------------- */

function BetaBanner() {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-cyan/30 bg-cyan/5 p-4">
      <span className="text-lg">📸</span>
      <div>
        <p className="flex items-center gap-2 text-sm font-semibold">
          Camera scan
          <span className="rounded-full bg-cyan/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-cyan">
            Beta
          </span>
        </p>
        <p className="mt-0.5 text-sm text-muted">
          We use a bank card in the photo as a known-size ruler, then you align
          markers for an accurate reading. Results are estimates — fine-tune in
          Manual entry if needed.
        </p>
      </div>
    </div>
  );
}

function Segment({
  a,
  b,
  color,
  label,
}: {
  a: Point;
  b: Point;
  color: string;
  label?: string;
}) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  return (
    <g>
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth={3} />
      {label && (
        <text
          x={mx}
          y={my - 8}
          fill={color}
          fontSize={13}
          fontWeight={700}
          textAnchor="middle"
          style={{ paintOrder: "stroke", stroke: "#0a0b0d", strokeWidth: 3 }}
        >
          {label}
        </text>
      )}
    </g>
  );
}

function Handle({
  p,
  color,
  onDown,
}: {
  p: Point;
  color: string;
  onDown: (e: React.PointerEvent) => void;
}) {
  return (
    <g onPointerDown={onDown} style={{ cursor: "grab" }}>
      <circle cx={p.x} cy={p.y} r={16} fill="transparent" />
      <circle cx={p.x} cy={p.y} r={8} fill={color} stroke="#0a0b0d" strokeWidth={2} />
    </g>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-xl border border-line bg-ink-2/60 p-3">
      <p className="text-xs text-faint">{label}</p>
      <p
        className={`mt-1 font-display text-xl font-bold ${
          accent ? "text-volt" : "text-fg"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function ConfidenceStat({ value }: { value: number }) {
  const tone =
    value >= 75 ? "text-volt" : value >= 55 ? "text-amber" : "text-rose";
  return (
    <div className="rounded-xl border border-line bg-ink-2/60 p-3">
      <p className="text-xs text-faint">Confidence</p>
      <div className={`mt-1 flex items-center gap-2 ${tone}`}>
        <p className="font-display text-xl font-bold">{value}%</p>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
          <div
            className="h-full rounded-full"
            style={{ width: `${value}%`, background: "currentColor" }}
          />
        </div>
      </div>
    </div>
  );
}
