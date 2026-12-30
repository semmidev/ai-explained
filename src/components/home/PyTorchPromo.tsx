import Link from "next/link";

/** Home-page banner for the PyTorch notebooks and the PyTorch appendix. */
export function PyTorchPromo() {
  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-orange-500/20 bg-gradient-to-r from-orange-500/10 to-orange-500/0 p-6 sm:flex-row sm:items-center">
      <div className="flex-1">
        <div className="text-xs font-bold uppercase tracking-widest text-orange-700">
          Ingin menulis kode sendiri?
        </div>
        <h2 className="mt-1 text-xl font-bold text-foreground">
          Coba konsep tiap bab dengan kode PyTorch
        </h2>
        <p className="mt-1 text-sm text-muted">
          Di akhir setiap bab, ada notebook opsional yang bisa langsung dijalankan di Google Colab tanpa instalasi. Kalau baru mulai belajar PyTorch, baca{" "}
          <span className="font-medium text-foreground">PyTorch dari Dasar</span>{" "}
          untuk mengenal dasar-dasarnya.
        </p>
      </div>
      <Link
        href="/appendix-pytorch"
        className="shrink-0 self-start rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-600 sm:self-center"
      >
        PyTorch dari Dasar →
      </Link>
    </div>
  );
}
