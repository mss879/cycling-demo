import type {
  Discipline,
  Experience,
  Measurements,
  Recommendation,
} from "./types";

/* ------------------------------- sizing maps ------------------------------ */

// Foot length (mm) -> EU shoe size. Adds a ~1.5cm last allowance, common rule.
function euShoeSize(footMm: number): number {
  const cm = footMm / 10;
  return Math.round((cm + 1.5) * 1.5);
}

// Hand length (mm) -> glove size.
function gloveSize(handMm: number): string {
  if (handMm < 170) return "XS";
  if (handMm < 180) return "S";
  if (handMm < 190) return "M";
  if (handMm < 200) return "L";
  if (handMm < 215) return "XL";
  return "XXL";
}

// Head circumference (mm) -> helmet size.
function helmetSize(headMm: number): string {
  const cm = headMm / 10;
  if (cm < 52) return "XS";
  if (cm < 56) return "S";
  if (cm < 59) return "M";
  if (cm < 62) return "L";
  return "XL";
}

// Chest circumference (mm) -> apparel size.
function apparelSize(chestMm: number): string {
  const cm = chestMm / 10;
  if (cm < 86) return "XS";
  if (cm < 94) return "S";
  if (cm < 102) return "M";
  if (cm < 110) return "L";
  if (cm < 118) return "XL";
  return "XXL";
}

// Height (mm) -> road frame size band.
function frameSize(heightMm?: number): string | null {
  if (!heightMm) return null;
  const cm = heightMm / 10;
  if (cm < 160) return "XS (48–50)";
  if (cm < 170) return "S (52)";
  if (cm < 178) return "M (54)";
  if (cm < 186) return "L (56)";
  if (cm < 193) return "XL (58)";
  return "XXL (60+)";
}

const disciplineBike: Record<Discipline, { name: string; price: string }> = {
  road: { name: "Aero road bike", price: "$2,400" },
  gravel: { name: "All-road gravel bike", price: "$2,100" },
  mtb: { name: "Trail full-suspension MTB", price: "$2,900" },
  commute: { name: "Urban commuter (belt drive)", price: "$1,200" },
  track: { name: "Fixed-gear track bike", price: "$1,800" },
};

const coachingByExperience: Record<
  Experience,
  { name: string; reason: string; price: string }
> = {
  beginner: {
    name: "Foundations 8-week plan",
    reason: "Build base fitness and bike-handling confidence from scratch.",
    price: "$149",
  },
  intermediate: {
    name: "Performance Builder (12 wk)",
    reason: "Structured intervals to lift your FTP and endurance.",
    price: "$229",
  },
  advanced: {
    name: "Race Sharpening (10 wk)",
    reason: "Periodised peaking block for event-day performance.",
    price: "$329",
  },
  racer: {
    name: "1:1 Elite Coaching",
    reason: "Dedicated coach, weekly analysis and race tactics.",
    price: "$199/mo",
  },
};

/* ------------------------------- the engine ------------------------------- */

export function recommend(
  m: Measurements,
  opts: { discipline?: Discipline; experience?: Experience } = {},
): Recommendation[] {
  const recs: Recommendation[] = [];

  if (m.foot_length) {
    const eu = euShoeSize(m.foot_length);
    const wide = m.foot_width && m.foot_width / m.foot_length > 0.4;
    recs.push({
      category: "Cycling Shoes",
      product: wide ? "Veloce Carbon (Wide)" : "Veloce Carbon Road Shoe",
      size: `EU ${eu}`,
      reason: `Stiff carbon sole for efficient power transfer.${
        wide ? " Wide last suits your broader forefoot." : ""
      }`,
      basis: `Foot length ${(m.foot_length / 10).toFixed(1)} cm`,
      price: "$219",
      emoji: "👟",
    });
  }

  if (m.head_circumference) {
    recs.push({
      category: "Helmet",
      product: "Aether MIPS Helmet",
      size: helmetSize(m.head_circumference),
      reason: "MIPS rotational protection with deep, secure fit.",
      basis: `Head circumference ${(m.head_circumference / 10).toFixed(1)} cm`,
      price: "$179",
      emoji: "🪖",
    });
  }

  if (m.hand_length) {
    recs.push({
      category: "Gloves",
      product: "GripTech Long-Finger Gloves",
      size: gloveSize(m.hand_length),
      reason: "Gel padding to cut road buzz on long rides.",
      basis: `Hand length ${(m.hand_length / 10).toFixed(1)} cm`,
      price: "$39",
      emoji: "🧤",
    });
  }

  if (m.chest) {
    const size = apparelSize(m.chest);
    recs.push({
      category: "Jersey",
      product: "AeroFit Race Jersey",
      size,
      reason: "Race-cut aero fit with three rear cargo pockets.",
      basis: `Chest ${(m.chest / 10).toFixed(1)} cm${
        m.shoulders ? ` · shoulders ${(m.shoulders / 10).toFixed(1)} cm` : ""
      }`,
      price: "$129",
      emoji: "🦺",
    });
  }

  if (m.torso || m.chest) {
    const size = apparelSize(m.chest ?? (m.torso as number) * 3);
    recs.push({
      category: "Bib Shorts",
      product: "Endurance Bib Shorts",
      size,
      reason: "High-density chamois for all-day comfort.",
      basis: m.torso ? `Torso ${(m.torso / 10).toFixed(1)} cm` : "Estimated from chest",
      price: "$149",
      emoji: "🩳",
    });
  }

  const frame = frameSize(m.height);
  if (opts.discipline) {
    const bike = disciplineBike[opts.discipline];
    recs.push({
      category: "Bike",
      product: bike.name,
      size: frame ?? "Sized at fitting",
      reason: frame
        ? "Frame band from your height; final stack/reach set at fitting."
        : "Add your height for an exact frame size.",
      basis: opts.discipline,
      price: bike.price,
      emoji: "🚲",
    });
  }

  if (opts.experience) {
    const coach = coachingByExperience[opts.experience];
    recs.push({
      category: "Coaching",
      product: coach.name,
      size: "—",
      reason: coach.reason,
      basis: `${opts.experience} rider`,
      price: coach.price,
      emoji: "📈",
    });
  }

  return recs;
}
