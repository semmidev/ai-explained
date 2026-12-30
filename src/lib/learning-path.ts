/**
 * Groups the main chapters into "parts" for the home page's learning path.
 * Each part names what the reader will understand by the end of it.
 */
export interface LearningPart {
  title: string;
  promise: string;
  /** Hex colour used for this part's illustrations and accents. */
  accent: string;
  /** A darker shade of `accent`, readable as text on a white background. */
  ink: string;
  slugs: string[];
}

export const learningPath: LearningPart[] = [
  {
    title: "Dasar-Dasar AI",
    promise: "Bagaimana model belajar mengenali pola dari angka tanpa diberi aturan untuk setiap contoh.",
    accent: "#3b82f6",
    ink: "#1d4ed8",
    slugs: ["computation", "optimization", "neurons"],
  },
  {
    title: "Makna dalam Angka",
    promise: "Bagaimana kata diwakili dengan angka dan mengapa prediksi kata berikutnya membantu model memahami pola bahasa.",
    accent: "#8b5cf6",
    ink: "#6d28d9",
    slugs: ["vectors", "embeddings", "next-word-prediction"],
  },
  {
    title: "Arsitektur Transformer",
    promise: "Susun konsep yang sudah kamu pelajari untuk memahami arsitektur di balik banyak chatbot modern.",
    accent: "#f59e0b",
    ink: "#b45309",
    slugs: ["attention", "positions", "transformers"],
  },
  {
    title: "Dari Model ke Asisten",
    promise: "Lihat bagaimana model yang semula melanjutkan teks dilatih untuk bercakap-cakap, bernalar, dan menjalankan tindakan.",
    accent: "#10b981",
    ink: "#047857",
    slugs: ["post-training", "conversations", "reasoning", "agents"],
  },
  {
    title: "AI di Dunia Nyata",
    promise: "Telusuri dampak AI di masyarakat serta risiko yang perlu dipahami ketika teknologi ini makin mampu.",
    accent: "#f43f5e",
    ink: "#be123c",
    slugs: ["society", "risk"],
  },
];

/** The part containing `slug`, with its 1-based number, if it's in one. */
export function getPartOf(slug: string): { part: LearningPart; number: number } | undefined {
  const i = learningPath.findIndex((p) => p.slugs.includes(slug));
  return i === -1 ? undefined : { part: learningPath[i], number: i + 1 };
}
