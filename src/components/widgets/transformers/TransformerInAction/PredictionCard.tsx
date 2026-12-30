"use client";

import type { PredictionRow } from "./types";

interface PredictionCardProps {
  predictions: PredictionRow[];
  predictionSlotToken: string;
  finalRep: string;
  answerEmbedding: { token: string; description: string };
}

export function PredictionCard({
  predictions,
  predictionSlotToken,
  finalRep,
  answerEmbedding,
}: PredictionCardProps) {
  const max = Math.max(...predictions.map((p) => p.probability));
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-lg border border-border bg-foreground/[0.03] p-4 text-sm">
        <div className="mb-2 text-xs font-medium uppercase tracking-wider text-muted">
          Representasi akhir memberi makan prediksi
        </div>
        <div className="mb-2 text-sm text-muted">
          Model membaca representasi ini dari kata akhir{" "}
          <span className="font-mono text-foreground">“{predictionSlotToken}”</span>:
        </div>
        <div className="mb-3 border-l-4 border-green-500 bg-green-50 px-3 py-2 text-sm text-foreground">
          {finalRep}
        </div>

        <div className="mb-3 rounded border-l-4 border-purple-400 bg-purple-50 px-3 py-2 dark:bg-purple-900/20">
          <div className="text-xs font-medium uppercase tracking-wider text-purple-900 dark:text-purple-300">
            Apa yang dikatakan model embedding tentang{answerEmbedding.token}”
          </div>
          <div className="mt-1 italic">{answerEmbedding.description}</div>
        </div>

        <div className="text-sm text-foreground/70">
          Akumulasi biru representasi erat cocok embedding ini itulah sebabnya “planet” dan “Earth” peringkat sebagai kandidat top.
        </div>
      </div>

      <div className="rounded-lg border border-border bg-foreground/[0.03] p-4 text-sm">
        <div className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">
          Prediksi · Kandidat token berikutnya
        </div>
        <div className="grid gap-1.5">
          {predictions.map((pred) => (
            <div key={pred.token} className="grid grid-cols-[100px_1fr_50px] items-center gap-2">
              <span className="font-mono text-sm font-medium">{pred.token}</span>
              <div className="h-2 rounded bg-surface">
                <div
                  className="h-2 rounded bg-accent"
                  style={{ width: `${(pred.probability / max) * 100}%` }}
                />
              </div>
              <span className="text-right text-sm font-medium text-muted">
                {Math.round(pred.probability * 100)}%
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 text-xs italic text-muted">
          Kemungkinan Illustrative ini adalah contoh buatan tangan, bukan model lari nyata.
        </div>
      </div>
    </div>
  );
}
