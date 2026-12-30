import type { Metadata } from "next";
import Link from "next/link";
import { getChapter, type Chapter } from "@/lib/curriculum";
import { learningPath } from "@/lib/learning-path";
import { getReadingMinutes } from "@/lib/reading-time";
import { PRODUCTION_URL } from "@/lib/site-url";
import { EducatorSignup } from "@/components/feedback/EducatorSignup";

const TITLE = "Untuk Pengajar";
const DESCRIPTION =
  "Panduan memakai Belajar AI Lapis demi Lapis di kelas, menyesuaikan materi dengan rencana belajar, dan memberi tugas kepada siswa.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/educators" },
  openGraph: { locale: "id_ID", title: TITLE, description: DESCRIPTION, images: ["/og/site.png"] },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og/site.png"],
  },
};

function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} menit`;
  const hours = Math.round(minutes / 30) / 2;
  return `sekitar ${hours.toLocaleString("id-ID")} jam`;
}

export default function EducatorsPage() {
  const parts = learningPath.map((part) => {
    const chapters = part.slugs
      .map((slug) => getChapter(slug))
      .filter((c): c is Chapter => !!c?.ready);
    const minutes = chapters.reduce((sum, c) => sum + getReadingMinutes(c.slug), 0);
    return { part, chapters, minutes };
  });
  const chapterCount = parts.reduce((sum, p) => sum + p.chapters.length, 0);
  const totalMinutes = parts.reduce((sum, p) => sum + p.minutes, 0);

  return (
    <main className="mx-auto max-w-3xl px-6 pb-24">
      <div className="py-12 sm:py-14">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Untuk Pengajar</h1>
        <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted">
          <p>
            Belajar AI Lapis demi Lapis menjelaskan cara kerja AI modern mulai dari dasar. Tutorial ini cocok untuk pembaca berusia sekitar 12 tahun ke atas. Bekal yang dibutuhkan hanya kemampuan berhitung dasar.
          </p>
          <p>
            Tutorial ini gratis, tanpa iklan dan pendaftaran. Siswa bisa langsung belajar tanpa memberikan informasi pribadi. Situs ini memakai Google Analytics untuk menghitung kunjungan dan memahami bagaimana tiap bab digunakan.
          </p>
        </div>
        <a
          href="#tell-me"
          className="mt-6 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-dark"
        >
          Memakai tutorial ini di kelas? Beri tahu saya
        </a>
      </div>

      <section aria-labelledby="course" className="scroll-mt-20">
        <h2 id="course" className="text-2xl font-bold text-foreground">
          Memasukkan Tutorial ke Rencana Belajar
        </h2>
        <p className="mt-2 leading-relaxed text-muted">
          Materi tiap bab melanjutkan pembahasan bab sebelumnya, jadi sebaiknya siswa membacanya secara berurutan. Ada {chapterCount} bab dalam {parts.length} bagian. Dengan satu bab per pertemuan atau tugas, siswa memerlukan {chapterCount} sesi atau sekitar {formatMinutes(totalMinutes)} untuk menyelesaikan semuanya. Perkiraan waktu di bawah mencakup membaca dan mencoba simulasi.
        </p>
        <ol className="mt-6 space-y-6">
          {parts.map(({ part, chapters, minutes }, i) => (
            <li key={part.title} className="rounded-xl border border-border bg-white p-5">
              <div className="h-1.5 w-12 rounded-full" style={{ backgroundColor: part.accent }} />
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-semibold text-foreground">
                  <span style={{ color: part.ink }}>Bagian {i + 1}:</span> {part.title}
                </h3>
                <span className="text-sm text-muted">{formatMinutes(minutes)}</span>
              </div>
              <p className="mt-1 text-sm text-muted">{part.promise}</p>
              <ul className="mt-4 divide-y divide-border">
                {chapters.map((c) => (
                  <li key={c.slug} className="flex items-baseline justify-between gap-4 py-2">
                    <span className="min-w-0">
                      <span className="mr-2 font-mono text-xs text-muted">{c.id}</span>
                      <Link href={`/${c.slug}`} className="font-medium text-foreground hover:text-accent-dark">
                        {c.title}
                      </Link>
                      <span className="block text-sm text-muted sm:inline sm:before:content-['_—_']">
                        {c.subtitle}
                      </span>
                    </span>
                    <span className="shrink-0 text-sm text-muted">
                      {getReadingMinutes(c.slug)} menit
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-muted">
          Bagian <Link href="/introduction" className="text-accent hover:text-accent-dark">pendahuluan</Link>{" "}
          menjelaskan alasan saya membuat tutorial ini. Bagian tersebut opsional dan bisa dibaca dalam dua menit.
        </p>
      </section>

      <section aria-labelledby="tips" className="mt-14">
        <h2 id="tips" className="text-2xl font-bold text-foreground">Kiat Mengajar</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted">
          <li>
            <strong className="text-foreground">Coba setiap bab sebelum mengajarkannya.</strong>{" "}
            Ini membantu kamu memperkirakan bagian yang mungkin membuat siswa tersendat. Siswa yang suka bereksperimen bisa memerlukan waktu lebih lama dari perkiraan.
          </li>
          <li>
            <strong className="text-foreground">Pasangkan dua siswa di satu perangkat.</strong>{" "}
            Ajak siswa mengubah pengaturan pada simulasi dan mendiskusikan apa yang terjadi. Percakapan itu membantu mereka memahami konsepnya.
          </li>
          <li>
            <strong className="text-foreground">Pakai kuis akhir bab untuk memeriksa pemahaman.</strong>{" "}
            Kuis singkat ini bisa dipakai sebagai penutup pertemuan atau untuk memeriksa pemahaman setelah siswa mengerjakan tugas.
          </li>
          <li>
            <strong className="text-foreground">Beri tantangan tambahan kepada siswa yang sudah bisa menulis kode.</strong>{" "}
            Setiap bab menautkan notebook Python di Google Colab yang memperagakan konsep serupa dengan kode PyTorch.
          </li>
        </ul>
      </section>

      <section aria-labelledby="assign" className="mt-14">
        <h2 id="assign" className="text-2xl font-bold text-foreground">Memberikan Tugas</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted">
          <li>
            Setiap bab memiliki tautan permanen, misalnya{" "}
            <a href={`${PRODUCTION_URL}/attention`} className="break-all text-accent hover:text-accent-dark">
              {PRODUCTION_URL.replace(/^https:\/\//, "")}/attention
            </a>
            . Tautannya bisa ditempel di Google Classroom, Canvas, atau platform belajar lain.
          </li>
          <li>
            Siswa bisa langsung membuka tautan dan mulai belajar tanpa akun.
          </li>
          <li>
            Jawaban kuis tersimpan di peramban pada perangkat siswa. Jawabannya bisa dilihat kembali pada perangkat yang sama. Saya tidak bisa mengakses jawaban siswa.
          </li>
        </ul>
      </section>

      <section id="tell-me" aria-labelledby="tell-me-heading" className="mt-14 scroll-mt-20 rounded-xl border border-accent/30 bg-accent/5 p-5 sm:p-6">
        <h2 id="tell-me-heading" className="text-2xl font-bold text-foreground">
          Memakai tutorial ini di kelas? Beri tahu saya
        </h2>
        <p className="mt-2 mb-5 leading-relaxed text-muted">
          Informasi tentang penggunaan tutorial ini di kelas membantu saya menentukan materi berikutnya. Formulir ini hanya perlu sekitar satu menit untuk diisi.
        </p>
        <EducatorSignup />
      </section>

      <section aria-labelledby="contact" className="mt-14">
        <h2 id="contact" className="text-2xl font-bold text-foreground">Ada pertanyaan?</h2>
        <p className="mt-2 leading-relaxed text-muted">
          Kalau kamu ingin berdiskusi tentang cara memakai tutorial ini di kelas atau punya pertanyaan lain, kirim email ke{" "}
          <a href="mailto:rob.ennals@gmail.com" className="text-accent hover:text-accent-dark">
            rob.ennals@gmail.com
          </a>
          Saya biasanya membalas.
        </p>
      </section>
    </main>
  );
}
