"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Cpu,
  Film,
  GraduationCap,
  Image as ImageIcon,
  RotateCcw,
  Scale,
  Search,
  Wrench,
} from "lucide-react";
import {
  mediaItems,
  mediaKindLabels,
  type MediaItem,
  type MediaKind,
  type MediaLevel,
} from "@/lib/media";

const KIND_TABS: Array<{ key: "all" | MediaKind; label: string }> = [
  { key: "all", label: "الكل" },
  { key: "image", label: "صور" },
  { key: "video", label: "فيديو" },
  { key: "tool", label: "أدوات" },
  { key: "learn", label: "تعلّم" },
];

const LEVELS: Array<"all" | MediaLevel> = ["all", "مبتدئ", "متوسط", "متقدم"];

const kindCounts: Record<"all" | MediaKind, number> = {
  all: mediaItems.length,
  image: mediaItems.filter((m) => m.kind === "image").length,
  video: mediaItems.filter((m) => m.kind === "video").length,
  tool: mediaItems.filter((m) => m.kind === "tool").length,
  learn: mediaItems.filter((m) => m.kind === "learn").length,
};

const kindIcons: Record<MediaKind, typeof ImageIcon> = {
  image: ImageIcon,
  video: Film,
  tool: Wrench,
  learn: GraduationCap,
};

const kindStyles: Record<MediaKind, string> = {
  image: "border-sky-400/30 bg-sky-500/10 text-sky-200",
  video: "border-fuchsia-400/30 bg-fuchsia-500/10 text-fuchsia-200",
  tool: "border-emerald-400/30 bg-emerald-500/10 text-emerald-200",
  learn: "border-amber-400/30 bg-amber-500/10 text-amber-200",
};

const levelStyles: Record<MediaLevel, string> = {
  "مبتدئ": "border-emerald-400/25 bg-emerald-500/10 text-emerald-300",
  "متوسط": "border-amber-400/25 bg-amber-500/10 text-amber-300",
  "متقدم": "border-rose-400/25 bg-rose-500/10 text-rose-300",
};

function MediaCard({ item }: { item: MediaItem }) {
  const KindIcon = kindIcons[item.kind];

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card card-hover group flex flex-col p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/5 text-2xl">
          {item.emoji}
        </span>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <span className={`chip border ${kindStyles[item.kind]}`}>
            <KindIcon size={13} />
            {mediaKindLabels[item.kind]}
          </span>
          <span className={`chip border ${levelStyles[item.level]}`}>
            {item.level}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <h3
          className="truncate text-base font-bold transition group-hover:text-indigo-300"
          dir="ltr"
          title={item.name}
        >
          {item.name}
        </h3>
        <p className="mt-1.5 text-xs leading-6 text-slate-400">
          {item.developer}
          <span className="mx-1.5 text-slate-600">•</span>
          <span dir="ltr" className="font-mono text-[11px] text-slate-500">
            {item.repo}
          </span>
        </p>
      </div>

      <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {item.highlights.map((h) => (
          <span
            key={h}
            className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] leading-5 text-slate-300"
          >
            {h}
          </span>
        ))}
      </div>

      <div className="mt-5 space-y-2.5 rounded-xl border border-white/10 bg-black/20 p-3.5">
        <div className="flex items-start gap-2.5 text-xs leading-6">
          <Scale size={14} className="mt-1 shrink-0 text-slate-500" />
          <p className="text-slate-400">
            <span className="text-slate-500">الرخصة: </span>
            <span className="text-slate-200">{item.license}</span>
          </p>
        </div>
        <div className="flex items-start gap-2.5 text-xs leading-6">
          <Cpu size={14} className="mt-1 shrink-0 text-slate-500" />
          <p className="text-slate-400">
            <span className="text-slate-500">المتطلبات: </span>
            <span className="text-slate-200">{item.vram}</span>
          </p>
        </div>
      </div>

      <div className="mt-auto pt-5">
        <p className="text-xs leading-6 text-slate-400">
          <span className="font-bold text-indigo-300">الأنسب لـ: </span>
          {item.bestFor}
        </p>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
          <span className="font-bold text-slate-200 transition group-hover:text-indigo-300">
            فتح المستودع على GitHub
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-500 transition group-hover:text-indigo-300">
            <span dir="ltr" className="font-mono text-[10px]">
              GitHub
            </span>
            <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </a>
  );
}

export default function MediaLibrary() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | MediaKind>("all");
  const [level, setLevel] = useState<"all" | MediaLevel>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mediaItems.filter((item) => {
      if (kind !== "all" && item.kind !== kind) return false;
      if (level !== "all" && item.level !== level) return false;
      if (!q) return true;

      const haystack = [
        item.name,
        item.repo,
        item.developer,
        item.description,
        item.bestFor,
        item.license,
        item.vram,
        mediaKindLabels[item.kind],
        ...item.highlights,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [query, kind, level]);

  const hasFilters = query.trim() !== "" || kind !== "all" || level !== "all";

  function resetFilters() {
    setQuery("");
    setKind("all");
    setLevel("all");
  }

  return (
    <div>
      {/* ===== أدوات البحث والتصفية ===== */}
      <div className="card mb-8 space-y-5 p-5 sm:p-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
          <label className="relative flex-1">
            <span className="sr-only">ابحث في مكتبة الوسائط</span>
            <Search
              size={17}
              className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث باسم النموذج أو الوصف أو الرخصة…"
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pe-4 ps-10 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-indigo-400/50 focus:bg-white/[0.06]"
            />
          </label>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="تصفية حسب النوع"
          >
            {KIND_TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setKind(t.key)}
                aria-pressed={kind === t.key}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition ${
                  kind === t.key
                    ? "border-indigo-400/50 bg-indigo-500/25 text-indigo-100"
                    : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200"
                }`}
              >
                {t.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    kind === t.key
                      ? "bg-indigo-400/25 text-indigo-100"
                      : "bg-white/5 text-slate-500"
                  }`}
                >
                  {kindCounts[t.key]}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
          <span className="text-xs text-slate-400">المستوى:</span>
          {LEVELS.map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => setLevel(lv)}
              aria-pressed={level === lv}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                level === lv
                  ? "border-cyan-400/50 bg-cyan-500/20 text-cyan-100"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200"
              }`}
            >
              {lv === "all" ? "كل المستويات" : lv}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-400">
          عرض{" "}
          <span className="font-bold text-indigo-300">{filtered.length}</span> من
          أصل {mediaItems.length} مصدراً مفتوحاً
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-indigo-300"
          >
            <RotateCcw size={13} />
            مسح الفلاتر
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="card flex flex-col items-center gap-3 p-14 text-center">
          <span className="text-4xl">🔍</span>
          <h3 className="font-bold">لا توجد نتائج مطابقة</h3>
          <p className="text-sm text-slate-400">
            جرّب كلمة بحث أخرى أو امسح الفلاتر لعرض المكتبة كاملة.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-slate-100 transition hover:bg-white/10"
          >
            <RotateCcw size={14} />
            مسح الفلاتر
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => (
            <MediaCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
