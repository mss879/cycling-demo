export interface Product {
  id: string;
  name: string;
  category: "Shoes" | "Helmets" | "Apparel" | "Components" | "Bikes" | "Accessories";
  price: number;
  emoji: string;
  accent: string; // hex for the gradient tile
  tag?: "Best seller" | "New" | "Pro fit";
  rating: number; // 0-5
  reviews: number;
  blurb: string;
  fitted?: boolean; // true if our fit studio recommends a size for this
}

export const PRODUCTS: Product[] = [
  {
    id: "shoe-veloce",
    name: "Veloce Carbon Road Shoe",
    category: "Shoes",
    price: 219,
    emoji: "👟",
    accent: "#c2f73f",
    tag: "Best seller",
    rating: 4.8,
    reviews: 312,
    blurb: "Stiff carbon sole, BOA dial, race-day power transfer.",
    fitted: true,
  },
  {
    id: "helmet-aether",
    name: "Aether MIPS Helmet",
    category: "Helmets",
    price: 179,
    emoji: "🪖",
    accent: "#50d8ff",
    tag: "Pro fit",
    rating: 4.7,
    reviews: 208,
    blurb: "MIPS rotational protection with deep, secure cradle.",
    fitted: true,
  },
  {
    id: "jersey-aerofit",
    name: "AeroFit Race Jersey",
    category: "Apparel",
    price: 129,
    emoji: "🦺",
    accent: "#ffb84d",
    rating: 4.6,
    reviews: 145,
    blurb: "Race-cut aero fabric with three rear cargo pockets.",
    fitted: true,
  },
  {
    id: "bib-endurance",
    name: "Endurance Bib Shorts",
    category: "Apparel",
    price: 149,
    emoji: "🩳",
    accent: "#ff6b81",
    rating: 4.9,
    reviews: 276,
    blurb: "High-density chamois engineered for all-day comfort.",
    fitted: true,
  },
  {
    id: "gloves-griptech",
    name: "GripTech Long-Finger Gloves",
    category: "Accessories",
    price: 39,
    emoji: "🧤",
    accent: "#c2f73f",
    rating: 4.5,
    reviews: 98,
    blurb: "Gel padding cuts road buzz on long rides.",
    fitted: true,
  },
  {
    id: "bike-sl",
    name: "Cadence SL Aero Road Bike",
    category: "Bikes",
    price: 2400,
    emoji: "🚲",
    accent: "#50d8ff",
    tag: "New",
    rating: 4.9,
    reviews: 64,
    blurb: "Featherweight aero frameset tuned for the fast group ride.",
    fitted: true,
  },
  {
    id: "bike-gr",
    name: "Cadence GR All-Road Gravel Bike",
    category: "Bikes",
    price: 2100,
    emoji: "🪨",
    accent: "#ffb84d",
    rating: 4.8,
    reviews: 51,
    blurb: "Go-anywhere geometry with clearance for 45mm tyres.",
    fitted: true,
  },
  {
    id: "pedals-power",
    name: "Vector Power Meter Pedals",
    category: "Components",
    price: 549,
    emoji: "⚙️",
    accent: "#c2f73f",
    rating: 4.4,
    reviews: 87,
    blurb: "Dual-sided watts, ±1% accuracy, easy swap between bikes.",
  },
  {
    id: "gps-computer",
    name: "RideOS GPS Computer",
    category: "Components",
    price: 279,
    emoji: "📟",
    accent: "#50d8ff",
    tag: "Best seller",
    rating: 4.7,
    reviews: 190,
    blurb: "Turn-by-turn maps, training metrics, 20-hour battery.",
  },
  {
    id: "glasses-aero",
    name: "Horizon Aero Sunglasses",
    category: "Accessories",
    price: 89,
    emoji: "🕶️",
    accent: "#ff6b81",
    rating: 4.6,
    reviews: 142,
    blurb: "Photochromic lens, full-coverage frameless design.",
  },
  {
    id: "bottle-insulated",
    name: "ChillRide Insulated Bottle",
    category: "Accessories",
    price: 22,
    emoji: "🚰",
    accent: "#ffb84d",
    rating: 4.5,
    reviews: 230,
    blurb: "Keeps drinks cold for 4 hours; high-flow valve.",
  },
  {
    id: "trainer-smart",
    name: "VeloWatt Smart Trainer",
    category: "Components",
    price: 699,
    emoji: "🏋️",
    accent: "#c2f73f",
    tag: "New",
    rating: 4.7,
    reviews: 73,
    blurb: "Direct-drive, whisper-quiet, ride any virtual world.",
  },
];

export function formatPrice(n: number): string {
  return "$" + n.toLocaleString("en-US");
}
