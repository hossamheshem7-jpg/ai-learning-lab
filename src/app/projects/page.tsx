import type { Metadata } from "next";
import { FolderGit2, GitBranch, TrendingUp } from "lucide-react";
import ProjectsGrid from "@/components/ProjectsGrid";

export const metadata: Metadata = {
  title: "مكتبة المشاريع",
  description:
    "أفضل مشاريع الذكاء الاصطناعي المفتوحة المصدر على GitHub — محدثة أسبوعياً ومصنفة حسب المجال.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <span className="chip border-emerald-400/30 bg-emerald-500/10 text-emerald-200">
          <TrendingUp size={14} />
          GitHub Trending — ديسمبر 2026
        </span>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
          مكتبة <span className="text-gradient">المشاريع الرائجة</span>
        </h1>
        <p className="mt-4 text-sm leading-8 text-slate-400 sm:text-base">
          مشاريع مفتوحة المصدر يتصدرها مطورو الذكاء الاصطناعي هذا الأسبوع.
          ابحث، صنّف، واختر مشروعاً لتقرأ كوده أو تساهم فيه — أفضل طريقة
          لتعلم البناء هي قراءة ما بناه الآخرون.
        </p>
      </div>

      <ProjectsGrid />

      <div className="card mt-12 flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:text-start">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 text-white">
          <GitBranch size={22} />
        </span>
        <div className="flex-1">
          <h2 className="font-bold">كيف تختار مشروعاً للتعلم؟</h2>
          <p className="mt-1 text-sm leading-8 text-slate-400">
            ابدأ بمشروع صغير تستطيع تشغيله محلياً في أقل من ساعة، اقرأ README
            جيداً، ثم حاول تعديل ميزة صغيرة — هذه أفضل دورة تدريبية عملية.
          </p>
        </div>
        <a
          href="https://github.com/trending"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-slate-100 transition hover:bg-white/10"
        >
          <FolderGit2 size={16} />
          GitHub Trending
        </a>
      </div>
    </div>
  );
}
