import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Halaman tidak ditemukan
      </h1>
      <Link
        href="/"
        className="mt-5 inline-block text-accent underline underline-offset-4 hover:text-accent-dark"
      >
        Kembali ke beranda
      </Link>
    </main>
  );
}
