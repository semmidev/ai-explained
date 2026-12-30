"use client";

import { useState } from "react";
import { ChatMessage } from "@/components/widgets/shared/ChatMessage";
import { WidgetContainer } from "@/components/widgets/shared/WidgetContainer";
import { WidgetTabs } from "@/components/widgets/shared/WidgetTabs";
import { getReasoningExample, reasoningExamples } from "./reasoningExamples";

export function ThinkFirst() {
  const [exampleId, setExampleId] = useState(reasoningExamples[0].id);
  const example = getReasoningExample(exampleId);

  return (
    <WidgetContainer
      title="Berpikir sebelum menjawab"
      description="Model itu menulis sendiri terlebih dahulu, dalam pesan yang tidak pernah dilihat manusia."
      onReset={() => setExampleId(reasoningExamples[0].id)}
    >
      <WidgetTabs
        tabs={reasoningExamples.map((e) => ({ id: e.id, label: e.label }))}
        activeTab={exampleId}
        onTabChange={setExampleId}
      />

      <div className="space-y-3">
        <ChatMessage
          sender="Human"
          kind="human"
          hidden={false}
          text={example.question}
        />
        <ChatMessage
          sender="Model, thinking"
          kind="model"
          hidden
          text={example.trace.join("\n")}
        />
        <ChatMessage
          sender="Model"
          kind="model"
          hidden={false}
          text={example.answer}
        />
      </div>

      <p className="mt-4 text-base leading-relaxed text-foreground">
        Pesan yang berlari adalah model yang berbicara dengan dirinya sendiri. Ini diprediksi satu token pada suatu waktu, persis seperti jawabannya, dan model membacanya kembali sebelum menulis jawaban itu.
      </p>
    </WidgetContainer>
  );
}
