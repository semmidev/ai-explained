"use client";

import { useState, useCallback } from "react";
import { WidgetContainer } from "../shared/WidgetContainer";

/* ------------------------------------------------------------------ */
/*  Math                                                              */
/* ------------------------------------------------------------------ */

function softmax(scores: number[]): number[] {
  const max = Math.max(...scores);
  const exps = scores.map((s) => Math.exp(s - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
}

/* ------------------------------------------------------------------ */
/*  Presets                                                           */
/* ------------------------------------------------------------------ */

interface Preset {
  label: string;
  scores: number[];
  description: string;
}

const LABELS = ["A", "B", "C", "D"];
const COLORS = [
  "bg-blue-500",
  "bg-amber-500",
  "bg-emerald-500",
  "bg-purple-500",
];
const COLORS_LIGHT = [
  "bg-blue-200 dark:bg-blue-800",
  "bg-amber-200 dark:bg-amber-800",
  "bg-emerald-200 dark:bg-emerald-800",
  "bg-purple-200 dark:bg-purple-800",
];

const PRESETS: Preset[] = [
  {
    label: "Nilai 1",
    scores: [1, 0, 0, 0],
    description:
      "Skor 1 dan sisanya 0 softmax tetap datar, jadi bahkan token yang mencetak skor tidak menyimpan sepotong.",
  },
  {
    label: "Nilai 9",
    scores: [9, 0, 0, 0],
    description:
      "Bentuk yang sama, tapi sekarang A skor 9, kali ini A mengambil hampir semua berat dan nol menghilang. skor yang lebih besar membuat pemenang mendominasi å itulah sebabnya model memperbesar skor mereka sebelum softmax.",
  },
  {
    label: "Semua sama",
    scores: [2, 2, 2, 2],
    description:
      "Ketika semua skor sama, softmax membagi berat badan secara merata 25% setiap orang tidak ada yang berteriak keras dari orang lain.",
  },
  {
    label: "Sedang, istirahat diam",
    scores: [3, 0, 0, 0],
    description:
      "A hanya cukup percaya diri, tapi tidak ada orang lain mengatakan apa-apa.",
  },
  {
    label: "Moderate memenuhi keras",
    scores: [3, 8, 0, 0],
    description:
      "A menang dengan nyaman tapi sekarang B berteriak lebih keras B tenggelam keluar A dan mengambil hampir semua berat suara sedang nyaris tidak mendaftar",
  },
  {
    label: "Ras tutup",
    scores: [3, 2.5, 2, 0],
    description:
      "Softmax menyebar berat badan di ketiganya.",
  },
  {
    label: "Dua pesaing",
    scores: [5, 5, 0, 0],
    description:
      "A dan B terikat dan keduanya jauh lebih tinggi dari C dan D Softmax memberi mereka sekitar 50% masing-masing dasi di atas.",
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export function SoftmaxExplorer() {
  const [scores, setScores] = useState<number[]>([3, 1, 1, 0]);

  const weights = softmax(scores);

  const handleReset = useCallback(() => {
    setScores([3, 1, 1, 0]);
  }, []);

  const handleSlider = (idx: number, val: number) => {
    setScores((prev) => {
      const next = [...prev];
      next[idx] = val;
      return next;
    });
  };

  const maxWeight = Math.max(...weights);

  return (
    <WidgetContainer
      title="Eksperimen Softmax"
      description="Tarik penggeser untuk mengubah skor mentah dan lihat bagaimana softmax mengubahnya menjadi berat."
      onReset={handleReset}
    >
      <div className="flex flex-col gap-5">
        {/* Presets */}
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              onClick={() => setScores([...p.scores])}
              className="rounded-full bg-foreground/5 px-3 py-1 text-xs font-medium text-muted transition-colors hover:bg-foreground/10 hover:text-foreground"
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Sliders + bars. Phones: label, slider and weight on one line with the
            bar underneath, so the slider gets real width. */}
        <div className="grid gap-4">
          {scores.map((score, i) => {
            const w = weights[i];
            const barPct = Math.max(w / maxWeight * 100, 2);
            return (
              <div key={i} className="grid grid-cols-[1.5rem_1fr_3.5rem] items-center gap-x-3 gap-y-1 sm:grid-cols-[2rem_1fr_4rem_1fr] sm:gap-3">
                {/* Label */}
                <span className="text-center font-mono text-sm font-bold text-foreground">
                  {LABELS[i]}
                </span>

                {/* Slider */}
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min={-2}
                    max={10}
                    step={0.5}
                    value={score}
                    onChange={(e) => handleSlider(i, parseFloat(e.target.value))}
                    className="w-full accent-accent"
                  />
                  <span className="w-8 text-right font-mono text-xs text-muted">
                    {score.toFixed(1)}
                  </span>
                </div>

                {/* Weight */}
                <span className="text-right font-mono text-sm font-bold">
                  {(w * 100).toFixed(1)}%
                </span>

                {/* Bar */}
                <div className={`col-span-2 col-start-2 h-3 rounded sm:col-span-1 sm:col-start-auto sm:h-6 ${COLORS_LIGHT[i]}`}>
                  <div
                    className={`h-full rounded ${COLORS[i]} transition-all duration-150`}
                    style={{ width: `${barPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Formula — shown but not emphasized */}
        <div className="rounded border border-border bg-foreground/[0.02] px-4 py-2.5 text-center">
          <span className="text-xs text-muted">Formulanya, jika kau penasaran: </span>
          <span className="font-mono text-xs text-foreground/70">
            loadfulgui) = e<sup className="text-[10px] sm:text-[9px]">mencetak gol</sup> / Σ e<sup className="text-[10px] sm:text-[9px]">mencetak gol</sup>
          </span>
        </div>

        {/* Contextual description */}
        {(() => {
          const preset = PRESETS.find(
            (p) => p.scores.every((s, i) => Math.abs(s - scores[i]) < 0.01)
          );
          if (preset) {
            return (
              <div className="rounded-lg border border-accent/30 bg-accent/5 px-4 py-3 text-sm text-foreground">
                {preset.description}
              </div>
            );
          }
          return null;
        })()}
      </div>
    </WidgetContainer>
  );
}
