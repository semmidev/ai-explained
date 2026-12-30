"use client";

import { useState } from "react";
import { ChatMessage } from "@/components/widgets/shared/ChatMessage";
import { WidgetContainer } from "@/components/widgets/shared/WidgetContainer";
import {
  completionFor,
  exchanges,
  isVisible,
  promptParts,
  senderKind,
  senderLabel,
  transcript,
} from "./chatTranscript";

type View = "raw" | "bubbles";

const firstReply = exchanges[0];

export function TranscriptViews() {
  const [view, setView] = useState<View>("raw");

  return (
    <WidgetContainer
      title="Sebuah percakapan adalah prompt dan completion"
      description="Pertukaran yang sama dengan teks mentah, dan sebagai pesan tutorial ini menarik dari sini."
      onReset={() => setView("raw")}
    >
      <div className="flex gap-2">
        {(["raw", "bubbles"] as View[]).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`flex-1 rounded-md border px-3 py-2 text-sm font-semibold transition-colors ${
              v === view
                ? "border-accent bg-accent/10 text-accent"
                : "border-border text-muted hover:bg-foreground/5"
            }`}
          >
            {v === "raw" ? "Sebagai teks" : "Sebagai pesan"}
          </button>
        ))}
      </div>

      {view === "raw" ? (
        <>
          <div className="mt-5 overflow-hidden rounded-lg border border-widget-border">
            <div className="border-b border-widget-border bg-surface px-4 py-2">
              <span className="text-xs font-bold uppercase tracking-widest text-muted">
                prompt
              </span>
            </div>
            <div className="whitespace-pre-wrap bg-surface px-4 py-3 font-mono text-sm leading-relaxed text-foreground">
              {promptParts(firstReply)
                .map((p) => p.text)
                .join("")}
            </div>
          </div>

          <div className="mt-4 overflow-hidden rounded-lg border border-accent/40">
            <div className="border-b border-accent/30 bg-accent/10 px-4 py-2">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                completion
              </span>
            </div>
            <div className="whitespace-pre-wrap bg-accent/5 px-4 py-3 font-mono text-sm leading-relaxed text-foreground">
              {completionFor(firstReply)}
            </div>
          </div>
        </>
      ) : (
        <div className="mt-5 space-y-3">
          {transcript.slice(0, firstReply + 1).map((turn, i) => (
            <ChatMessage
              key={i}
              sender={senderLabel(turn)}
              kind={senderKind(turn)}
              hidden={!isVisible(turn)}
              text={turn.text}
            />
          ))}
        </div>
      )}

      <p className="mt-4 text-base leading-relaxed text-foreground">
        {view === "raw"
          ? "prompt berakhir dengan penanda yang membuka pergantian model, dan post-training adalah apa yang diajarkan untuk menulis tanggapan dan diakhiri dengan akhir token."
          : "Teks yang sama, digambar sebagai pesan, yang lebih mudah untuk diikuti. Yang berlari di prompt tetapi tidak pernah ditampilkan kepada manusia."}
      </p>
    </WidgetContainer>
  );
}
