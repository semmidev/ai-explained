export interface Chapter {
  id: number;
  slug: string;
  title: string;
  /** Title shown in search results and link previews, phrased the way people
   * search for the topic. Falls back to `title`. */
  searchTitle?: string;
  subtitle: string;
  prerequisites: number[];
  description: string;
  ready?: boolean;
  polishing?: boolean;
  section?: "appendix" | "intro";
}

export const chapters: Chapter[] = [
  {
    id: 0,
    slug: "introduction",
    title: "Pendahuluan",
    subtitle: "Tentang tutorial ini dan cara menggunakannya",
    prerequisites: [],
    description:
      "Panduan interaktif untuk memahami cara kerja AI modern. Mulai dari dasar dengan bekal berhitung sederhana.",
    ready: true,
    section: "intro",
  },
  {
    id: 1,
    slug: "computation",
    title: "Komputasi",
    searchTitle: "Komputasi — Apa Itu Model AI?",
    subtitle: "Semuanya bisa dinyatakan dengan angka",
    prerequisites: [],
    description:
      "Teks, gambar, dan suara bisa diwakili oleh angka. Lihat bagaimana model mengolah angka dan mengapa nilai parameternya menentukan hasil.",
    ready: true,
  },
  {
    id: 2,
    slug: "optimization",
    title: "Optimasi",
    searchTitle: "Optimasi — Cara AI Belajar dengan Gradient Descent",
    subtitle: "Kekuatan perbaikan bertahap",
    prerequisites: [1],
    description:
      "Dari evolusi hingga uji A/B dan gradient descent, lihat bagaimana perubahan kecil yang bisa diuji menghasilkan perbaikan besar ketika diulang.",
    ready: true,
  },
  {
    id: 3,
    slug: "neurons",
    title: "Jaringan Saraf",
    searchTitle: "Memahami Jaringan Saraf lewat Contoh Interaktif",
    subtitle: "Merancang jaringan saraf",
    prerequisites: [2],
    description:
      "Kenali neuron sebagai unit komputasi, susun neuron menjadi jaringan, dan pahami cara backpropagation menghitung perubahan bobot.",
    ready: true,
  },
  {
    id: 4,
    slug: "vectors",
    title: "Vektor",
    searchTitle: "Vektor dan Hasil Kali Titik dalam AI",
    subtitle: "Menggambarkan dunia dengan angka",
    prerequisites: [3],
    description:
      "Gambarkan posisi, warna, dan sifat hewan dengan daftar angka. Gunakan hasil kali titik untuk membandingkan vektor dan memahami cara kerja neuron.",
    ready: true,
  },
  {
    id: 5,
    slug: "embeddings",
    title: "Embedding",
    searchTitle: "Memahami Embedding Kata secara Interaktif",
    subtitle: "Dari kata ke makna",
    prerequisites: [4],
    description:
      "Ikuti perjalanan dari one-hot encoding hingga representasi yang dipelajari model. Jelajahi kedekatan makna dan analogi kata di ruang embedding.",
    ready: true,
  },
  {
    id: 6,
    slug: "next-word-prediction",
    title: "Prediksi Kata Berikutnya",
    searchTitle: "Prediksi Kata Berikutnya — Cara LLM Menghasilkan Teks",
    subtitle: "Memahami lewat prediksi",
    prerequisites: [5],
    description:
      "Bandingkan n-gram dan jaringan saraf untuk melihat bagaimana prediksi kata berikutnya mendorong model mempelajari tata bahasa, fakta, dan pola dalam teks.",
    ready: true,
  },
  {
    id: 7,
    slug: "attention",
    title: "Attention",
    searchTitle: "Memahami Attention pada Transformer secara Interaktif",
    subtitle: "Saat token mencari informasi dari token lain",
    prerequisites: [6],
    description:
      "Pelajari bagaimana token memilih informasi dari token lain dengan embedding, hasil kali titik, dan jaringan saraf.",
    ready: true,
  },
  {
    id: 8,
    slug: "positions",
    title: "Positional Encoding",
    searchTitle: "Positional Encoding pada Transformer",
    subtitle: "Bagaimana model mengetahui urutan token?",
    prerequisites: [7],
    description:
      "Attention perlu informasi posisi agar bisa mengenali urutan token. Coba penalti jarak dan lihat cara RoPE menggunakan rotasi untuk menyatakan posisi.",
    ready: true,
  },
  {
    id: 9,
    slug: "transformers",
    title: "Transformer",
    searchTitle: "Transformer — Cara Kerja LLM",
    subtitle: "Satu arsitektur untuk berbagai tugas",
    prerequisites: [8],
    description:
      "Ikuti sebuah kalimat melewati lapisan transformer dan lihat bagaimana attention serta jaringan saraf bekerja sama untuk memprediksi token berikutnya.",
    ready: true,
  },
  {
    id: 10,
    slug: "post-training",
    title: "Post-Training",
    searchTitle: "Post-Training — Dari Model Dasar ke Asisten",
    subtitle: "Mengajari model untuk membantu",
    prerequisites: [9],
    description:
      "Lihat bagaimana tahap pelatihan tambahan mengarahkan model dasar, yang awalnya belajar melanjutkan teks, agar bisa mengikuti instruksi dan membantu pengguna.",
    ready: true,
  },
  {
    id: 11,
    slug: "conversations",
    title: "Percakapan",
    searchTitle: "Percakapan — Cara Kerja Chatbot AI",
    subtitle: "Bagaimana teks menjadi percakapan?",
    prerequisites: [10],
    description:
      "Pelajari bagaimana chatbot menyusun riwayat percakapan, penanda peran, dan system prompt menjadi masukan bagi model pada setiap giliran.",
    ready: true,
  },
  {
    id: 12,
    slug: "reasoning",
    title: "Penalaran",
    searchTitle: "Penalaran — Cara Kerja Model Penalaran AI",
    subtitle: "Berpikir dengan menuliskan langkah",
    prerequisites: [11],
    description:
      "Model penalaran dapat menghasilkan langkah antara sebelum menjawab. Lihat mengapa cara ini membantu menyelesaikan persoalan yang memerlukan beberapa langkah.",
    ready: true,
  },
  {
    id: 13,
    slug: "agents",
    title: "Agen",
    searchTitle: "Agen — Cara Kerja Agen AI",
    subtitle: "Dari menjawab ke bertindak",
    prerequisites: [11],
    description:
      "Gabungkan model dengan program yang menjalankan tool, mengambil instruksi, dan menyimpan catatan. Pelajari peran tool, skill, dan memori pada agen AI.",
    ready: true,
  },
  {
    id: 14,
    slug: "society",
    title: "AI dan Masyarakat",
    searchTitle: "AI and Society: Bias, Truth, and Energy Use",
    subtitle: "Bagaimana AI mengubah masyarakat?",
    prerequisites: [13],
    description:
      "Telusuri dampak penggunaan AI terhadap keadilan, pendidikan, informasi, dan pemakaian sumber daya.",
    ready: true,
  },
  {
    id: 15,
    slug: "risk",
    title: "Risiko Katastrofik",
    searchTitle: "Risiko Katastrofik — Seberapa Parah AI Bisa Keliru?",
    subtitle: "Bagaimana AI bisa berperan dalam bencana?",
    prerequisites: [14],
    description:
      "Pelajari beberapa skenario bencana yang dibahas dalam perdebatan tentang AI, bukti yang tersedia, dan upaya mengurangi risikonya.",
    ready: true,
  },
  {
    id: 16,
    slug: "matrix-math",
    title: "Matematika Matriks",
    subtitle: "Rotasi, peregangan, dan perubahan ruang",
    prerequisites: [4],
    description:
      "Lihat bagaimana matriks mengubah vektor dan bagaimana perubahan geometris itu muncul di setiap lapisan jaringan saraf.",
  },
  {
    id: 17,
    slug: "training",
    title: "Membuat Pelatihan Berhasil",
    subtitle: "Mengapa melatih jaringan dalam itu sulit?",
    prerequisites: [3],
    description:
      "Pelajari peran fungsi aktivasi, regularisasi, dropout, jadwal laju pembelajaran, dan Adam dalam melatih jaringan saraf modern.",
  },
  {
    id: 18,
    slug: "mixture-of-experts",
    title: "Mixture of Experts",
    subtitle: "Mengaktifkan submodel sesuai kebutuhan",
    prerequisites: [9],
    description:
      "Lihat bagaimana router memilih submodel yang relevan sehingga hanya sebagian parameter perlu diaktifkan untuk setiap masukan.",
  },
  {
    id: 19,
    slug: "long-context",
    title: "Konteks Panjang",
    subtitle: "Memproses lebih banyak teks",
    prerequisites: [9],
    description:
      "Simak bagaimana KV caching, sparse attention, dan teknik penskalaan posisi membantu model menangani urutan yang lebih panjang.",
  },
  {
    id: 20,
    slug: "inference",
    title: "Inferensi dan Perangkat Keras",
    subtitle: "Menjalankan model dengan efisien",
    prerequisites: [9],
    description:
      "Pelajari peran GPU, CUDA, FlashAttention, KV caching, speculative decoding, dan bandwidth memori dalam mempercepat inferensi.",
  },
  {
    id: 21,
    slug: "interpretability",
    title: "Interpretabilitas",
    subtitle: "Menyelidiki cara kerja model",
    prerequisites: [9],
    description:
      "Lihat cara peneliti memakai sparse autoencoder, visualisasi fitur, dan penelusuran sirkuit untuk memahami komputasi di dalam model.",
  },
  {
    id: 22,
    slug: "reinforcement-learning",
    title: "Reinforcement Learning",
    subtitle: "Belajar dari pengalaman",
    prerequisites: [2],
    description:
      "Pahami bagaimana model belajar melalui tindakan, imbalan, dan konsekuensi dalam tugas seperti bermain gim atau mengendalikan robot.",
  },
  {
    id: 23,
    slug: "self-play",
    title: "Self-Play",
    subtitle: "Belajar dengan bermain melawan diri sendiri",
    prerequisites: [22],
    description:
      "Pelajari bagaimana AlphaZero meningkatkan strategi lewat permainan berulang melawan dirinya sendiri dan bagaimana gagasan serupa dipakai untuk melatih penalaran.",
  },
  {
    id: 24,
    slug: "alignment",
    title: "Alignment",
    subtitle: "Menyelaraskan perilaku model dengan tujuan pengguna",
    prerequisites: [10, 22],
    description:
      "Lihat bagaimana RLHF membantu menyesuaikan perilaku asisten dan bagaimana optimasi yang berlebihan bisa membuat model sekadar menyenangkan pengguna.",
  },
  {
    id: 25,
    slug: "synthetic-data",
    title: "Distilasi dan Data Sintetis",
    subtitle: "Saat model mengajari model lain",
    prerequisites: [9],
    description:
      "Pahami bagaimana model yang lebih kecil dapat belajar meniru model besar dan bagaimana keluaran model bisa menjadi data pelatihan.",
  },
  {
    id: 26,
    slug: "vision",
    title: "Pemahaman Gambar",
    subtitle: "Cara model membaca gambar",
    prerequisites: [9],
    description:
      "Pelajari bagaimana gambar dibagi menjadi bagian kecil yang diproses seperti token, serta kenali pendekatan CLIP dan Vision Transformer.",
  },
  {
    id: 27,
    slug: "image-generation",
    title: "Generasi Gambar",
    subtitle: "Membuat gambar dengan model AI",
    prerequisites: [9],
    description:
      "Lihat bagaimana model difusi mengubah noise menjadi gambar secara bertahap dan bagaimana ruang laten merepresentasikan kemungkinan gambar.",
  },
  {
    id: 28,
    slug: "world-models",
    title: "World Models",
    subtitle: "Mempelajari simulasi lingkungan",
    prerequisites: [27],
    description:
      "Pelajari bagaimana model generatif dapat mempelajari pola gerak, hubungan sebab-akibat, dan dinamika lingkungan dari data.",
  },
  {
    id: 29,
    slug: "audio",
    title: "Audio",
    subtitle: "Mendengarkan, berbicara, dan bernyanyi",
    prerequisites: [9],
    description:
      "Lihat bagaimana model mengolah gelombang suara untuk mengenali ucapan, membuat suara sintetis, dan menghasilkan audio.",
  },
  {
    id: 30,
    slug: "hallucination",
    title: "Halusinasi dan Grounding",
    subtitle: "Mengaitkan jawaban dengan informasi yang dapat diperiksa",
    prerequisites: [9],
    description:
      "Pahami mengapa model bisa memberi jawaban keliru dengan yakin, mengapa hal itu sulit dideteksi, dan kapan grounding bisa membantu.",
  },
  {
    id: 31,
    slug: "context",
    title: "Manajemen Konteks",
    subtitle: "Menyediakan informasi yang relevan",
    prerequisites: [5, 9],
    description:
      "Pelajari cara menyusun prompt, mengambil informasi dari sumber lain, dan memanfaatkan memori agar model mendapat konteks yang tepat.",
  },
  {
    id: 32,
    slug: "appendix-pytorch",
    title: "PyTorch dari Dasar",
    searchTitle: "PyTorch dari Dasar untuk Pemula",
    subtitle: "Pengantar praktis untuk mulai menulis kode AI",
    prerequisites: [],
    description:
      "Pasang PyTorch atau mulai di Colab, coba operasi tensor pertama, dan latih jaringan saraf sederhana.",
    section: "appendix",
    ready: true,
  },
  {
    id: 33,
    slug: "glossary",
    title: "Glosarium",
    searchTitle: "Glosarium AI",
    subtitle: "Definisi istilah dari seluruh tutorial",
    prerequisites: [],
    description:
      "Temukan definisi singkat istilah teknis dan tautan menuju bab yang membahasnya.",
    section: "appendix",
    ready: true,
  },
];

export function getChapter(slug: string): Chapter | undefined {
  return chapters.find((c) => c.slug === slug);
}

export function getMainChapters(): Chapter[] {
  return chapters.filter((c) => !c.section);
}

export function getIntroChapter(): Chapter | undefined {
  return chapters.find((c) => c.section === "intro");
}

export function getAppendixChapters(): Chapter[] {
  return chapters.filter((c) => c.section === "appendix");
}

/**
 * How prose refers to a chapter, e.g. "Chapter 6". This is the single place the
 * wording lives, so changing how cross-references read is one edit here rather
 * than a sweep through every `content.mdx`. The number is a chapter's 1-based
 * position among the main chapters, derived from ordering so it stays correct if
 * chapters are reordered.
 */
export function getChapterRefLabel(chapter: Chapter): string {
  if (chapter.section === "appendix") return `Lampiran ${getAppendixLabel(chapter)}`;
  if (chapter.section === "intro") return chapter.title;
  const idx = getMainChapters().findIndex((c) => c.id === chapter.id);
  return idx === -1 ? chapter.title : `Bab ${idx + 1}`;
}

export function getAppendixLabel(chapter: Chapter): string {
  const appendixes = getAppendixChapters();
  const idx = appendixes.findIndex((c) => c.id === chapter.id);
  return `A${idx + 1}`;
}

export function getAdjacentChapters(slug: string): {
  prev: Chapter | undefined;
  next: Chapter | undefined;
} {
  const chapter = chapters.find((c) => c.slug === slug);
  // Navigate within the same section. The intro chapter is paired with the
  // main chapters so readers can move from the introduction into chapter 1
  // and back, but appendix chapters navigate among themselves.
  const pool =
    chapter?.section === "appendix"
      ? getAppendixChapters()
      : [...(getIntroChapter() ? [getIntroChapter()!] : []), ...getMainChapters()];
  const readyPool = pool.filter((c) => c.ready);
  const idx = readyPool.findIndex((c) => c.slug === slug);
  return {
    prev: idx > 0 ? readyPool[idx - 1] : undefined,
    next: idx < readyPool.length - 1 ? readyPool[idx + 1] : undefined,
  };
}
