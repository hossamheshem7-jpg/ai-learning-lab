import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Clock, GraduationCap } from "lucide-react";
import { sortedLessons } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "الدروس",
  description:
    "دروس عربية مبسطة في الذكاء الاصطناعي: النماذج اللغوية، هندسة الأوامر، RAG، الوكلاء، والضبط الدقيق.",
};

const levelColors: Record<string, string> = {
  "مبتدئ": "bg-emerald-500/15 text-emerald-300 border-emerald-400/25",
  "متوسط": "bg-amber-500/15 text-amber-300 border-amber-400/25",
  "متقدم": "bg-rose-500/15 text-rose-300 border-rose-400/25",
};

export default function LessonsPage() {
  const all = sortedLessons();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-12 max-w-2xl">
        <span className="chip border-indigo-400/30 bg-indigo-500/10 text-indigo-200">
          <BookOpen size={14} />
          المنهج العربي
        </span>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
          دروس <span className="text-gradient">الذكاء الاصطناعي</span>
        </h1>
        <p className="mt-4 text-sm leading-8 text-slate-400 sm:text-base">
          مسار متكامل من الصفر: افهم كيف تعمل النماذج، ثم أتقن التعامل معها،
          ثم ابنِ فوقها تطبيقات ووكلاء — {all.length} دروس عملية بمدة إجمالية
          تقارب 100 دقيقة من القراءة والتطبيق.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {all.map((lesson) => (
          <Link
            key={lesson.slug}
            href={`/lessons/${lesson.slug}`}
            className="card card-hover group flex flex-col p-6"
          >
            <div className="flex items-start justify-between">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-indigo-500/15 text-3xl">
                {lesson.emoji}
              </span>
              <span
                className={`chip border ${levelColors[lesson.level] ?? ""}`}
              >
                {lesson.level}
              </span>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
              <span className="font-bold text-indigo-300">
                الدرس {lesson.order}
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span>{lesson.tag}</span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span className="inline-flex items-center gap-1">
                <Clock size={12} />
                {lesson.duration}
              </span>
            </div>

            <h2 className="mt-2 text-lg font-bold leading-8 transition group-hover:text-indigo-300">
              {lesson.title}
            </h2>
            <p className="mt-2 flex-1 text-sm leading-7 text-slate-400">
              {lesson.description}
            </p>

            <span className="mt-5 inline-flex items-center gap-1.5 border-t border-white/10 pt-4 text-sm font-bold text-indigo-300">
              ابدأ الدرس
              <ArrowLeft
                size={15}
                className="transition group-hover:-translate-x-1"
              />
            </span>
          </Link>
        ))}
      </div>

      <div className="card mt-12 flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:text-start">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white">
          <GraduationCap size={22} />
        </span>
        <div className="flex-1">
          <h2 className="font-bold">القاعدة الأولى: التعلّم بالتطبيق</h2>
          <p className="mt-1 text-sm leading-7 text-slate-400">
            بعد كل درس، افتح المختبر وجرّب ما قرأته على نموذج حقيقي — دقيقتان
            من التطبيق أفضل من ساعة قراءة إضافية.
          </p>
        </div>
        <Link
          href="/playground"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:brightness-110"
        >
          افتح المختبر
          <ArrowLeft size={15} />
        </Link>
      </div>
    </div>
  );
}
