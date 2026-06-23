// Geometry + lightweight computer-vision helpers for the camera (beta) flow.
//
// Accuracy strategy (no server, no heavy ML — deterministic and offline):
//   1. The user includes a standard bank/credit card in the photo. Per ISO/IEC
//      7810 ID-1 every such card is exactly 85.60 mm on its long edge. Aligning
//      a line to that edge gives an absolute mm-per-pixel scale.
//   2. A second line (the "calipers") is aligned to the body part's extremes.
//      Real mm = pixel-length × scale.
//   3. Both lines auto-SNAP to the strongest nearby image edge (Sobel gradient),
//      and the user can nudge any endpoint for the final word.
//   4. Confidence is derived from how crisp the edges under the endpoints are.
//
// A reference object is the single biggest lever for real-world photo
// measurement accuracy, which is why the card is central to the flow.

export const CARD_LONG_EDGE_MM = 85.6; // ISO/IEC 7810 ID-1 long edge

export interface Point {
  x: number;
  y: number;
}

export function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/** mm per pixel given the card's long edge length in pixels. */
export function scaleFromCard(cardEdgePx: number): number {
  if (cardEdgePx <= 0) return 0;
  return CARD_LONG_EDGE_MM / cardEdgePx;
}

/** Convert a pixel distance to millimetres using a known scale. */
export function toMm(px: number, mmPerPx: number): number {
  return px * mmPerPx;
}

/* --------------------------- edge / gradient CV --------------------------- */

function lum(data: Uint8ClampedArray, idx: number): number {
  return 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
}

/**
 * Sobel gradient magnitude at an (x, y) pixel of an ImageData. Higher = a
 * sharper edge (more contrast), which we treat as a more reliable measurement
 * point.
 */
export function edgeStrengthAt(img: ImageData, x: number, y: number): number {
  const { width, height, data } = img;
  const xi = Math.round(x);
  const yi = Math.round(y);
  if (xi < 1 || yi < 1 || xi >= width - 1 || yi >= height - 1) return 0;
  const at = (dx: number, dy: number) =>
    lum(data, ((yi + dy) * width + (xi + dx)) * 4);

  const gx =
    -at(-1, -1) - 2 * at(-1, 0) - at(-1, 1) +
    at(1, -1) + 2 * at(1, 0) + at(1, 1);
  const gy =
    -at(-1, -1) - 2 * at(0, -1) - at(1, -1) +
    at(-1, 1) + 2 * at(0, 1) + at(1, 1);
  return Math.hypot(gx, gy);
}

/**
 * Search a small neighbourhood around `p` and return the point with the
 * strongest edge — used to snap a user's endpoint onto a crisp boundary.
 */
export function snapToEdge(img: ImageData, p: Point, radius = 14): Point {
  let best = p;
  let bestScore = edgeStrengthAt(img, p.x, p.y);
  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      if (dx === 0 && dy === 0) continue;
      const s = edgeStrengthAt(img, p.x + dx, p.y + dy);
      // Prefer strong edges but bias toward staying close to the original point.
      const penalty = Math.hypot(dx, dy) * 4;
      if (s - penalty > bestScore) {
        bestScore = s - penalty;
        best = { x: p.x + dx, y: p.y + dy };
      }
    }
  }
  return best;
}

/**
 * Confidence 0–100 for a measurement, blending the edge crispness under both
 * endpoints with a sanity check that the segment is long enough to be reliable.
 */
export function confidenceFor(
  img: ImageData,
  a: Point,
  b: Point,
): number {
  const ea = edgeStrengthAt(img, a.x, a.y);
  const eb = edgeStrengthAt(img, b.x, b.y);
  // Normalise: ~120+ gradient is a strong edge.
  const edgeScore = Math.min(1, (ea + eb) / 2 / 120);
  const lenScore = Math.min(1, distance(a, b) / 120); // longer = less % error
  const raw = 0.65 * edgeScore + 0.35 * lenScore;
  return Math.round(40 + raw * 55); // floor ~40, cap ~95
}

/** Downscale a canvas to a small JPEG data URL for storing a thumbnail. */
export function canvasThumbnail(
  source: HTMLCanvasElement,
  maxW = 320,
): string {
  const scale = Math.min(1, maxW / source.width);
  const w = Math.round(source.width * scale);
  const h = Math.round(source.height * scale);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) return "";
  ctx.drawImage(source, 0, 0, w, h);
  return c.toDataURL("image/jpeg", 0.6);
}
