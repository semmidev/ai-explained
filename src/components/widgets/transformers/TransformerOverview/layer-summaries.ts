import type { LayerId } from "@/components/widgets/transformers/TransformerInAction/types";

/**
 * Short, middle-school-friendly summaries shown when the user clicks a layer label.
 * Tied to the simple "the dog chased its tail" example used by the overview widget.
 */
export const LAYER_SUMMARIES: Record<LayerId, string> = {
  L0: "Model mulai dari representasi awal setiap token. 'dog' dan 'its' belum diberi informasi dari token lain.",
  L1: "Setiap token mengambil informasi dari token tepat sebelumnya. Ini memberikan konteks tentang token tetangganya.",
  L2: "Kata ganti 'its' melihat ke belakang untuk mencari acuannya. Ia mendapat informasi dari 'dog' dan 'chased'. Keduanya merujuk pada anjing dengan informasi tambahan yang berbeda.",
  L3: "(tidak dipakai pada contoh ini)",
  L4: "(tidak dipakai pada contoh ini)",
  L5: "(tidak dipakai pada contoh ini)",
  Predict: "Model mencocokkan representasi token terakhir dengan kosakatanya. Prediksi teratasnya adalah 'tail'.",
};
