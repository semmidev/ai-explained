"use client";

import { useState, useMemo, useCallback } from "react";
import { WidgetContainer } from "../shared/WidgetContainer";
import { WidgetTabs } from "../shared/WidgetTabs";

type InputType = "image" | "text" | "sound";

interface SizeOption {
  label: string;
  count: number;
}

interface DepthOption {
  label: string;
  values: number;
}

interface InputConfig {
  label: string;
  sizeLabel: string;
  depthLabel: string;
  sizes: SizeOption[];
  depths: DepthOption[];
  defaultSize: number;
  defaultDepth: number;
  explain: (size: SizeOption, depth: DepthOption) => string;
}

const INPUT_CONFIGS: Record<InputType, InputConfig> = {
  image: {
    label: "Gambar",
    sizeLabel: "Image size",
    depthLabel: "Color depth",
    sizes: [
      { label: "2\u00d72", count: 4 },
      { label: "3\u00d73", count: 9 },
      { label: "4\u00d74", count: 16 },
      { label: "8\u00d78", count: 64 },
      { label: "28\\u00d728 (MNIST)", count: 784 },
      { label: "256\u00d7256", count: 65536 },
      { label: "512\u00d7512", count: 262144 },
      { label: "1080p foto", count: 2073600 },
    ],
    depths: [
      { label: "Hitam & putih", values: 2 },
      { label: "Skala abu-abu (256 nuansa)", values: 256 },
      { label: "Warna penuh (RGB)", values: 16777216 },
    ],
    defaultSize: 0,
    defaultDepth: 0,
    explain: (size, depth) =>
      `${size.count.toLocaleString()} pixels, each with ${depth.values.toLocaleString()} possible values`,
  },
  text: {
    label: "Teks",
    sizeLabel: "Text length",
    depthLabel: "Character set",
    sizes: [
      { label: "1 karakter", count: 1 },
      { label: "5 karakter", count: 5 },
      { label: "10 karakter", count: 10 },
      { label: "Sebuah tweet (280 karakter)", count: 280 },
      { label: "Sebuah paragraf (500 karakter)", count: 500 },
      { label: "Sebuah halaman (2.000 karakter)", count: 2000 },
    ],
    depths: [
      { label: "Hanya digit (0\\u20139)", values: 10 },
      { label: "Huruf kecil (a\\u2013z)", values: 26 },
      { label: "Karakter papan tik", values: 95 },
      { label: "Unicode (semua bahasa)", values: 65536 },
    ],
    defaultSize: 0,
    defaultDepth: 0,
    explain: (size, depth) =>
      `${size.count.toLocaleString()} characters, each with ${depth.values.toLocaleString()} possibilities`,
  },
  sound: {
    label: "Suara",
    sizeLabel: "Duration",
    depthLabel: "Quality",
    sizes: [
      { label: "0,1 detik", count: 4410 },
      { label: "1 detik", count: 44100 },
      { label: "5 detik", count: 220500 },
      { label: "30 detik", count: 1323000 },
      { label: "3 menit (sebuah lagu)", count: 7938000 },
    ],
    depths: [
      { label: "Rendah (256 tingkat)", values: 256 },
      { label: "Kualitas CD (65,536 tingkat)", values: 65536 },
    ],
    defaultSize: 0,
    defaultDepth: 0,
    explain: (size, depth) =>
      `${size.count.toLocaleString()} samples, each with ${depth.values.toLocaleString()} possible levels`,
  },
};

const COMPARISONS = [
  { label: "Biji - bijian pasir di Bumi", exponent: 19 },
  { label: "Bintang di alam semesta diamati", exponent: 24 },
  { label: "Atom dalam tubuh manusia", exponent: 28 },
  { label: "Atom di Bumi", exponent: 50 },
  { label: "Atom di alam semesta diamati", exponent: 80 },
  { label: "Kemungkinan permainan catur", exponent: 120 },
];

function formatBigNumber(count: number, values: number): { mantissa: string; exponent: number } {
  const log10Total = count * Math.log10(values);
  const exponent = Math.floor(log10Total);
  const mantissa = Math.pow(10, log10Total - exponent);
  return { mantissa: mantissa.toFixed(2), exponent };
}

const INPUT_TYPE_TABS: { id: InputType; label: string }[] = [
  { id: "image", label: "Gambar" },
  { id: "text", label: "Teks" },
  { id: "sound", label: "Suara" },
];

export function LookupTableExplosion() {
  const [inputType, setInputType] = useState<InputType>("image");
  const [sizeIdx, setSizeIdx] = useState(0);
  const [depthIdx, setDepthIdx] = useState(0);
  const config = INPUT_CONFIGS[inputType];
  const size = config.sizes[sizeIdx];
  const depth = config.depths[depthIdx];

  const resetState = useCallback(() => {
    setSizeIdx(0);
    setDepthIdx(0);
  }, []);

  const switchType = (type: InputType) => {
    setInputType(type);
    setSizeIdx(INPUT_CONFIGS[type].defaultSize);
    setDepthIdx(INPUT_CONFIGS[type].defaultDepth);
  };

  const { mantissa, exponent } = useMemo(
    () => formatBigNumber(size.count, depth.values),
    [size.count, depth.values]
  );

  const intensity = Math.min(exponent / 100, 1);

  return (
    <WidgetContainer
      title="Seberapa Besar Tabel Pencarian?"
      description="Berapa banyak catatan yang dibutuhkan tabel pencarian?"
      onReset={resetState}
    >
      {/* Type selector */}
      <WidgetTabs
        tabs={INPUT_TYPE_TABS}
        activeTab={inputType}
        onTabChange={switchType}
      />

      {/* Size selector */}
      <div className="mb-3">
        <p className="mb-1.5 text-xs font-medium text-muted">{config.sizeLabel}</p>
        <div className="flex flex-wrap gap-1.5">
          {config.sizes.map((s, i) => (
            <button
              key={i}
              onClick={() => setSizeIdx(i)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-2.5 sm:py-1 ${
                sizeIdx === i
                  ? "bg-accent text-white"
                  : "bg-surface text-muted hover:text-foreground"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Depth selector */}
      <div className="mb-4">
        <p className="mb-1.5 text-xs font-medium text-muted">{config.depthLabel}</p>
        <div className="flex flex-wrap gap-1.5">
          {config.depths.map((d, i) => (
            <button
              key={i}
              onClick={() => setDepthIdx(i)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-2.5 sm:py-1 ${
                depthIdx === i
                  ? "bg-accent text-white"
                  : "bg-surface text-muted hover:text-foreground"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Explanation */}
      <p className="mb-3 text-center text-xs text-muted">
        {config.explain(size, depth)}
      </p>

      {/* Big number */}
      <div className="text-center">
        <p className="mb-1 text-xs text-muted">
          {depth.values.toLocaleString()}<sup className="max-sm:text-[10px]">{size.count.toLocaleString()}</sup> kemungkinan masukan =
        </p>
        <p
          className="font-mono text-3xl font-bold transition-colors duration-300"
          style={{
            color: `color-mix(in srgb, var(--color-foreground) ${Math.round((1 - intensity) * 100)}%, var(--color-error) ${Math.round(intensity * 100)}%)`,
          }}
        >
          {exponent <= 6 ? (
            <>{Math.pow(depth.values, size.count).toLocaleString()}</>
          ) : (
            <>
              {mantissa} × 10<sup>{exponent.toLocaleString()}</sup>
            </>
          )}
        </p>
        <p className="mt-1 text-xs text-muted">masukan tabel dibutuhkan</p>
      </div>

      {/* Comparisons */}
      <div className="mt-4 space-y-1.5">
        {COMPARISONS.map((comp) => {
          const exceeded = exponent >= comp.exponent;
          return (
            <div
              key={comp.label}
              className={`flex items-center justify-between rounded-md px-3 py-1.5 text-xs transition-all duration-300 ${
                exceeded
                  ? "bg-error/10 text-error font-medium"
                  : "bg-surface text-muted"
              }`}
            >
              <span>{comp.label}</span>
              <span className="font-mono">
                ~10<sup className="max-sm:text-[10px]">{comp.exponent}</sup>
                {exceeded && " \u2713"}
              </span>
            </div>
          );
        })}
      </div>

      {exponent > 80 && (
        <p className="mt-3 text-center text-xs font-medium text-error">
          Lebih banyak masukan daripada atom di alam semesta yang dapat diamati!
        </p>
      )}
    </WidgetContainer>
  );
}
