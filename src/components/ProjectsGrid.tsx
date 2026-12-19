"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Flame,
  Search,
  Star,
} from "lucide-react";
import {
  categories,
  categoryColors,
  formatCount,
  repos,
  type Repo,
} from "@/lib/projects";

const langColors: Record<string, string> = {
  Python: "bg-sky-400",
  TypeScript: "bg-blue-400",
  JavaScript: "bg-yellow-400",
  Rust: "bg-orange-400",
  "C++": "bg-fuchsia-400",
  HTML: "bg-orange-300",
};

type SortKey = "stars" | "weekly";

function RepoCard({ repo }: { repo: Repo }) {
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card card-hover group flex flex-col p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/5 text-2xl">
          {repo.emoji}
        </span>
        <span
          className={`chip border ${
            categoryColors[repo.category] ?? ""
          }`}
        >
          {repo.category}
        </span>
      </div>

      <h3
        className="mt-4 truncate text-base font-bold transition group-hover:text-indigo-300"
        dir="ltr"
      >
        {repo.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-7 text-slate-400">
        {repo.description}
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
        <div className="flex items-center gap-3.5 text-slate-300">
          <span className="inline-flex items-center gap-1 font-bold text-amber-300">
            <Star size={13} fill="currentColor" />
            {formatCount(repo.stars)}
          </span>
          <span className="inline-flex items-center gap-1 text-emerald-300">
            <Flame size={13} />
            +{formatCount(repo.weekly)}
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-400">
            <span
              className={`h-2 w-2 rounded-full ${
                langColors[repo.language] ?? "bg-slate-400"
              }`}
            />
            {repo.language}
          </span>
        </div>
        <ArrowUpRight
          size={16}
          className="text-slate-500 transition group-hover:text-indigo-300"
        />
      </div>
    </a>
  );
}

export default function ProjectsGrid() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("الكل");
  const [sort, setSort] = useState<SortKey>("weekly");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return repos
      .filter((r) => category === "الكل" || r.category === category)
      .filter(
        (r) =>
          !q ||
          r.name.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.language.toLowerCase().includes(q),
      )
      .sort((a, b) => (sort === "stars" ? b.stars - a.stars : b.weekly - a.weekly));
  }, [query, category, sort]);

  return (
    <div>
      {/* Controls */}
      <div className="card mb-8 space-y-5 p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">بحث</span>
            <Search
              size={17}
              className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث باسم المشروع أو الوصف أو اللغة…"
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pe-4 ps-10 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-indigo-400/50 focus:bg-white/[0.06]"
            />
          </label>

          <div className="flex overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] text-sm">
            <button
              type="button"
              onClick={() => setSort("weekly")}
              className={`flex flex-1 items-center justify-center gap-1.5 px-4 py-2.5 font-medium transition ${
                sort === "weekly"
                  ? "bg-indigo-500/25 text-indigo-200"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Flame size={15} />
              الأكثر رواجاً
            </button>
            <button
              type="button"
              onClick={() => setSort("stars")}
              className={`flex flex-1 items-center justify-center gap-1.5 px-4 py-2.5 font-medium transition ${
                sort === "stars"
                  ? "bg-indigo-500/25 text-indigo-200"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Star size={15} />
              الأكثر نجوماً
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                category === c
                  ? "border-indigo-400/50 bg-indigo-500/25 text-indigo-100"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-5 text-sm text-slate-400">
        عرض <span className="font-bold text-indigo-300">{filtered.length}</span>{" "}
        من أصل {repos.length} مشروعاً
      </p>

      {filtered.length === 0 ? (
        <div className="card flex flex-col items-center gap-3 p-14 text-center">
          <span className="text-4xl">🔍</span>
          <h3 className="font-bold">لا توجد مشاريع مطابقة</h3>
          <p className="text-sm text-slate-400">
            جرّب كلمة بحث أخرى أو اختر «الكل» من التصنيفات.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((repo) => (
            <RepoCard key={repo.name} repo={repo} />
          ))}
        </div>
      )}
    </div>
  );
}
