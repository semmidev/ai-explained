"use client";

import { Callout } from "@/components/mdx/Callout";
import { HoneypotField, useMessageForm } from "./useMessageForm";

export function Feedback() {
  const { status, error, handleSubmit } = useMessageForm((field) => ({
    type: "feedback",
    name: field("name"),
    email: field("email"),
    message: field("message"),
  }));

  return (
    <section className="mt-12 border-t border-foreground/10 pt-8">
      <Callout type="info" title="Kirim masukan">
        Kalau ada bagian yang membingungkan, topik yang perlu dijelaskan lebih dalam, atau pertanyaan yang belum dibahas, kirimkan pesan. Saya akan membalas lewat email jika sempat.
      </Callout>
      {status === "success" ? (
        <p className="mt-4 rounded-md bg-success/10 p-4 text-sm">
          Terima kasih. Pesanmu sudah terkirim.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 grid gap-4">
          <HoneypotField />
          <label className="grid gap-1 text-sm">
            <span>Nama kamu (opsional)</span>
            <input
              type="text"
              name="name"
              maxLength={100}
              className="rounded-md border border-foreground/20 bg-background px-3 py-2"
            />
          </label>
          <label className="grid gap-1 text-sm">
            <span>
              Email kamu{" "}
              <span className="text-foreground/60">
                (wajib diisi agar saya bisa membalas)
              </span>
            </span>
            <input
              type="email"
              name="email"
              required
              maxLength={200}
              className="rounded-md border border-foreground/20 bg-background px-3 py-2"
            />
          </label>
          <label className="grid gap-1 text-sm">
            <span>Pesan</span>
            <textarea
              name="message"
              required
              minLength={1}
              maxLength={5000}
              rows={5}
              className="rounded-md border border-foreground/20 bg-background px-3 py-2"
            />
          </label>
          {status === "error" && error && (
            <p className="text-sm text-warning" role="alert">
              {error}
            </p>
          )}
          <div>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-background disabled:opacity-60"
            >
              {status === "submitting" ? "Mengirim…" : "Kirim"}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
