import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import { getLesson, lessons, sortedLessons, type LessonBlock } from "@/lib/lessons";

type Props = {
  params: Promise<{ slug: string }>;
};

// الصفحة بأكملها تعتمد على الـ slug (عنوان، محتوى، تنقل) — لا يوجد هيكل مشترك
// يستحق الجلب المسبق، لذا نسمح للمسار بأن يكون blocking بدل تحذير instant-navigation
export const instant = false;

export function generateStaticParams() {
  return lessons.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) return {};
  return {
    title: lesson.title,
    description: lesson.description,
  };
}

function Block({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case "p":
      return <p className="text-[15px] leading-9 text-slate-300">{block.text}</p>;
    case "ul":
      return (
        <ul className="space-y-2.5">
          {block.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[15px] leading-8 text-slate-300"
            >
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "code":
      return (
        <pre className="code-block" dir="ltr">
          <code>{block.code}</code>
        </pre>
      );
    case "tip":
      return (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/10 p-4">
          <Lightbulb size={19} className="mt-1 shrink-0 text-amber-300" />
          <p className="text-sm leading-8 text-amber-100/90">{block.text}</p>
        </div>
      );
  }
}

export default async function LessonPage({ params }: Props) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  const all = sortedLessons();
  const index = all.findIndex((l) => l.slug === lesson.slug);
  const prev = index > 0 ? all[index - 1] : null;
  const next = index < all.length - 1 ? all[index + 1] : null;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <nav className="mb-8 flex items-center gap-2 text-sm text-slate-400">
        <Link href="/lessons" className="transition hover:text-indigo-300">
          الدروس
        </Link>
        <span>/</span>
        <span className="text-slate-300">الدرس {lesson.order}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* ===== Content ===== */}
        <article className="min-w-0">
          <header className="card p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-indigo-500/15 text-3xl">
                {lesson.emoji}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip border-indigo-400/30 bg-indigo-500/10 text-indigo-200">
                  الدرس {lesson.order}
                </span>
                <span className="chip">{lesson.tag}</span>
                <span className="chip">{lesson.level}</span>
                <span className="chip inline-flex items-center gap-1">
                  <Clock size={12} />
                  {lesson.duration}
                </span>
              </div>
            </div>

            <h1 className="mt-5 text-2xl font-extrabold leading-[1.4] sm:text-3xl">
              {lesson.title}
            </h1>
            <p className="mt-3 text-[15px] leading-8 text-slate-400">
              {lesson.description}
            </p>
          </header>

          <div className="mt-8 space-y-8">
            {lesson.sections.map((section, i) => (
              <section key={section.heading} className="card p-6 sm:p-8">
                <h2 className="flex items-center gap-3 text-lg font-extrabold sm:text-xl">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-indigo-500/15 text-sm font-bold text-indigo-300">
                    {i + 1}
                  </span>
                  {section.heading}
                </h2>
                <div className="mt-5 space-y-4">
                  {section.blocks.map((block, bi) => (
                    <Block key={bi} block={block} />
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Takeaways */}
          <section className="mt-8 rounded-3xl border border-emerald-400/25 bg-emerald-500/[0.07] p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-emerald-200">
              <Sparkles size={19} />
              خلاصة الدرس
            </h2>
            <ul className="mt-4 space-y-3">
              {lesson.takeaways.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm leading-8 text-emerald-50/90">
                  <CheckCircle2 size={17} className="mt-1.5 shrink-0 text-emerald-300" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Prev / Next */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/lessons/${prev.slug}`}
                className="card card-hover flex items-center gap-3 p-5"
              >
                <ArrowRight size={18} className="shrink-0 text-indigo-300" />
                <div className="min-w-0">
                  <span className="text-xs text-slate-400">الدرس السابق</span>
                  <p className="truncate text-sm font-bold">{prev.title}</p>
                </div>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/lessons/${next.slug}`}
                className="card card-hover flex items-center justify-end gap-3 p-5 text-end"
              >
                <div className="min-w-0">
                  <span className="text-xs text-slate-400">الدرس التالي</span>
                  <p className="truncate text-sm font-bold">{next.title}</p>
                </div>
                <ArrowLeft size={18} className="shrink-0 text-indigo-300" />
              </Link>
            ) : (
              <Link
                href="/playground"
                className="card card-hover flex items-center justify-end gap-3 p-5 text-end"
              >
                <div>
                  <span className="text-xs text-slate-400">أكملت المنهج؟</span>
                  <p className="text-sm font-bold">انتقل إلى المختبر وجرّب</p>
                </div>
                <ArrowLeft size={18} className="shrink-0 text-cyan-300" />
              </Link>
            )}
          </div>
        </article>

        {/* ===== Sidebar ===== */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            <h2 className="text-sm font-bold text-slate-200">محتويات الدرس</h2>
            <ol className="mt-3 space-y-1.5">
              {lesson.sections.map((s, i) => (
                <li key={s.heading} className="text-sm leading-7 text-slate-400">
                  <span className="me-2 font-mono text-xs text-indigo-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.heading}
                </li>
              ))}
            </ol>
          </div>

          <div className="card mt-4 p-5">
            <h2 className="text-sm font-bold text-slate-200">الدروس الأخرى</h2>
            <ul className="mt-3 space-y-1">
              {all
                .filter((l) => l.slug !== lesson.slug)
                .map((l) => (
                  <li key={l.slug}>
                    <Link
                      href={`/lessons/${l.slug}`}
                      className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-indigo-300"
                    >
                      <span className="text-lg">{l.emoji}</span>
                      <span className="line-clamp-1">{l.title}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <Link
            href="/playground"
            className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-indigo-500 to-violet-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:brightness-110"
          >
            <Sparkles size={16} />
            طبّق في المختبر
          </Link>
        </aside>
      </div>
    </div>
  );
}
