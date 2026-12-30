"use client";

import { useState } from "react";
import { ChatMessage } from "@/components/widgets/shared/ChatMessage";
import { WidgetContainer } from "@/components/widgets/shared/WidgetContainer";
import {
  isVisible,
  senderKind,
  senderLabel,
  withSystemPrompt,
} from "./chatTranscript";

type View = "raw" | "bubbles";

const markers: Record<string, string> = {
  system: "<|system|>",
  user: "<|user|>",
  assistant: "<|assistant|>",
};

export function SystemPromptView() {
  const [view, setView] = useState<View>("bubbles");
  const turns = withSystemPrompt();

  return (
    <WidgetContainer
      title="system prompt"
      description="Sebuah pesan di bagian atas percakapan bahwa manusia tidak pernah melihat."
      onReset={() => setView("bubbles")}
    >
      <div className="flex gap-2">
        {(["bubbles", "raw"] as View[]).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`flex-1 rounded-md border px-3 py-2 text-sm font-semibold transition-colors ${
              v === view
                ? "border-accent bg-accent/10 text-accent"
                : "border-border text-muted hover:bg-foreground/5"
            }`}
          >
            {v === "bubbles" ? "Sebagai pesan" : "Sebagai teks"}
          </button>
        ))}
      </div>

      {view === "bubbles" ? (
        <div className="mt-5 space-y-3">
          {turns.map((turn, i) => (
            <ChatMessage
              key={i}
              sender={senderLabel(turn)}
              kind={senderKind(turn)}
              hidden={!isVisible(turn)}
              text={turn.text}
            />
          ))}
        </div>
      ) : (
        <div className="mt-5 whitespace-pre-wrap rounded-lg border border-widget-border bg-surface px-4 py-3 font-mono text-sm leading-relaxed text-foreground">
          {turns
            .map((t) => `${markers[t.role]}${t.text}<|end|>`)
            .join("\n") + "\n<|assistant|>"}
        </div>
      )}

      <p className="mt-4 text-base leading-relaxed text-foreground">
        system prompt bukanlah kanal khusus atau suatu aturan yang dipaksa untuk ditaati. Ini adalah teks di bagian atas dari arus yang sama, diletakkan di sana oleh harness daripada oleh kamu, dan model melengkapi dokumen yang ditemukannya sendiri.
      </p>
    </WidgetContainer>
  );
}
