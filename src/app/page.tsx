import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Bot,
  Clapperboard,
  Code2,
  FlaskConical,
  FolderGit2,
  GraduationCap,
  Layers,
  Rocket,
  Sparkles,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
import { lessons } from "@/lib/lessons";
import { formatCount, repos } from "@/lib/projects";

const features = [
  {
    icon: GraduationCap,
    title: "دروس مبسّطة بالعربية",
    text: "من مفاهيم النماذج اللغوية إلى RAG والوكلاء والضبط الدقيق — بلغة واضحة وأمثلة عملية دون حشو أكاديمي.",
    color: "from-indigo-500 to-violet-500",
    href: "/lessons",
  },
  {
    icon: FlaskConical,
    title: "مختبر حي ومباشر",
    text: "تحدّث مع نماذج ذكاء اصطناعي حقيقية مجانية من متصفحك، بدّل النماذج وقارن الإجابات، وشاهد الرد يُكتب حرفاً بحرف.",
    color: "from-cyan-500 to-sky-500",
    href: "/playground",
  },
  {
    icon: FolderGit2,
    title: "مكتبة مشاريع رائجة",
    text: "أفضل مشاريع GitHub المفتوحة هذا الأسبوع مصنّفة حسب المجال، لتستلهم وتتتبع أحدث ما يبنيه المجتمع.",
    color: "from-emerald-500 to-teal-500",
    href: "/projects",
  },
  {
    icon: Clapperboard,
    title: "استوديو وسائط ومولّد صور",
    text: "ولّد صوراً مجاناً داخل الموقع عبر FLUX أو ارفع صورة لتعديلها، واستكشف مكتبة نماذج الصور والفيديو المفتوحة المصدر مع الرخص ومتطلبات كارت الشاشة ودليل تشغيل محلي.",
    color: "from-fuchsia-500 to-rose-500",
    href: "/media",
  },
];

const steps = [
  {
    icon: BookOpen,
    title: "ابدأ بالأساسيات",
    text: "افهم كيف يولّد النموذج النص، وما معنى التوكنات ونافذة السياق والهلوسة.",
  },
  {
    icon: Code2,
    title: "أتقن هندسة الأوامر",
    text: "تعلّم وصفة الدور والمهمة والسياق والصيغة، واجعل المخرجات دقيقة وثابتة.",
  },
  {
    icon: Bot,
    title: "RAG والوكلاء",
    text: "اربط النماذج بمصادرك عبر الاسترجاع، وابنِ وكلاء يستخدمون الأدوات بأمان.",
  },
  {
    icon: Rocket,
    title: "أطلق تطبيقك الأول",
    text: "احصل على مفتاح OpenRouter مجاني وابنِ محادثة متدفقة تعمل من موقعك.",
  },
];

export default function Home() {
  const featuredLessons = lessons.slice(0, 3);
  const trendingRepos = [...repos].sort((a, b) => b.weekly - a.weekly).slice(0, 4);

  return (
    <div className="overflow-hidden">
      {/* ===== Hero ===== */}
      <section className="relative">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]" />
        <div className="pointer-events-none absolute -top-24 start-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/25 blur-[110px]" />
        <div className="pointer-events-none absolute top-20 end-10 h-56 w-56 rounded-full bg-cyan-500/15 blur-[100px]" />

        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-4 pb-20 pt-16 text-center sm:px-6 sm:pt-24">
          <span className="chip animate-fade-up border-indigo-400/30 bg-indigo-500/10 text-indigo-200">
            <Sparkles size={14} />
            منصة عربية مجانية للتعلّم والتطبيق
          </span>

          <h1 className="animate-fade-up mt-6 max-w-3xl text-4xl font-extrabold leading-[1.25] sm:text-6xl sm:leading-[1.2]">
            تعلّم <span className="text-gradient">الذكاء الاصطناعي</span>
            <br />
            وطبّقه فوراً بين يديك
          </h1>

          <p className="animate-fade-up mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg sm:leading-9">
            دروس عملية باللغة العربية، مختبر تفاعلي تتحدث فيه مع نماذج حقيقية
            مجاناً، مكتبة مشاريع GitHub الأكثر رواجاً، واستوديو وسائط يولّد
            الصور ويعدّل الصور التي ترفعها مجاناً داخل الموقع — كل ما تحتاجه
            لتنطلق من الفهم إلى البناء.
          </p>

          <div className="animate-fade-up mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <Link
              href="/lessons"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-indigo-500 to-violet-500 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-indigo-600/30 transition hover:brightness-110 sm:w-auto"
            >
              <GraduationCap size={18} />
              ابدأ التعلّم مجاناً
              <ArrowLeft size={16} />
            </Link>
            <Link
              href="/playground"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-bold text-slate-100 backdrop-blur transition hover:border-indigo-400/40 hover:bg-indigo-500/10 sm:w-auto"
            >
              <FlaskConical size={18} />
              جرّب المختبر الآن
            </Link>
          </div>

          <div className="animate-fade-up mt-14 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: BookOpen, value: `${lessons.length}`, label: "دروس عملية" },
              { icon: FolderGit2, value: `${repos.length}+`, label: "مشروعاً رائجاً" },
              { icon: Zap, value: "مجاني", label: "نماذج عبر OpenRouter" },
              { icon: Layers, value: "RTL", label: "عربي بالكامل" },
            ].map((s) => (
              <div
                key={s.label}
                className="card flex flex-col items-center gap-1.5 px-3 py-4"
              >
                <s.icon size={18} className="text-indigo-300" />
                <span className="text-xl font-extrabold">{s.value}</span>
                <span className="text-xs text-slate-400">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Features ===== */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            كل ما تحتاجه في <span className="text-gradient">مكان واحد</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-400">
            لا نظريات معقدة ولا شهادات مدفوعة — فقط فهم واضح، وتجربة عملية،
            وأفكار مشاريع حقيقية.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              className="card card-hover group flex flex-col p-6"
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${f.color} text-white shadow-lg`}
              >
                <f.icon size={22} />
              </span>
              <h3 className="mt-5 text-lg font-bold transition group-hover:text-indigo-300">
                {f.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-7 text-slate-400">
                {f.text}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-300">
                اكتشف المزيد
                <ArrowLeft size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== Learning path ===== */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="card relative overflow-hidden p-6 sm:p-10">
          <div className="pointer-events-none absolute -end-16 -top-16 h-56 w-56 rounded-full bg-violet-600/20 blur-[90px]" />
          <div className="relative">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              مسارك المقترح في <span className="text-gradient">4 خطوات</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
              اتبع الخطوات بالترتيب، وخصص لكل خطوة جلسة تطبيق في المختبر — بهذا
              يثبت ما تعلمته.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <div
                  key={s.title}
                  className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <span className="absolute -top-3 end-4 rounded-full border border-indigo-400/30 bg-[#101830] px-2.5 py-0.5 text-xs font-bold text-indigo-300">
                    الخطوة {i + 1}
                  </span>
                  <s.icon size={24} className="text-cyan-300" />
                  <h3 className="mt-3 font-bold">{s.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-slate-400">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Featured lessons ===== */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">ابدأ من هنا</h2>
            <p className="mt-2 text-sm text-slate-400">
              أول دروس المنهج — مرتبة من الأسهل إلى الأعمق.
            </p>
          </div>
          <Link
            href="/lessons"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-indigo-300 transition hover:text-indigo-200"
          >
            كل الدروس
            <ArrowLeft size={15} />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {featuredLessons.map((lesson) => (
            <Link
              key={lesson.slug}
              href={`/lessons/${lesson.slug}`}
              className="card card-hover group flex flex-col p-6"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-500/15 text-2xl">
                  {lesson.emoji}
                </span>
                <span className="chip">{lesson.tag}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold transition group-hover:text-indigo-300">
                {lesson.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-7 text-slate-400">
                {lesson.description}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
                <span className="flex items-center gap-3">
                  <span>{lesson.level}</span>
                  <span className="h-1 w-1 rounded-full bg-slate-600" />
                  <span>{lesson.duration}</span>
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-indigo-300">
                  الدرس {lesson.order}
                  <ArrowLeft size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== Trending repos ===== */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="inline-flex items-center gap-2 text-2xl font-extrabold sm:text-3xl">
              <TrendingUp size={24} className="text-emerald-300" />
              الأكثر رواجاً على GitHub
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              مشاريع مفتوحة المصدر يتصدرها المجتمع هذا الأسبوع.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-indigo-300 transition hover:text-indigo-200"
          >
            كل المشاريع
            <ArrowLeft size={15} />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {trendingRepos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover flex gap-4 p-5"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/5 text-2xl">
                {repo.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="truncate font-bold" dir="ltr">
                    {repo.name}
                  </h3>
                  <span className="chip border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
                    +{formatCount(repo.weekly)} / أسبوع
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-slate-400">
                  {repo.description}
                </p>
                <div className="mt-3 flex items-center gap-3 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1 font-bold text-amber-300">
                    <Star size={13} fill="currentColor" />
                    {formatCount(repo.stars)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                    {repo.language}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-indigo-400/25 bg-gradient-to-l from-indigo-600/25 via-violet-600/15 to-cyan-500/15 p-8 text-center sm:p-12">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative">
            <span className="text-4xl">🧪</span>
            <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
              جاهز لأول تجربة؟ لا تحتاج بطاقة ائتمان
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-300">
              أضف مفتاح OpenRouter المجاني إلى ملف <code dir="ltr" className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs text-cyan-300">.env.local</code>{" "}
              ثم افتح المختبر وابدأ المحادثة مع أول نموذج.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/playground"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 shadow-xl transition hover:bg-indigo-100"
              >
                <FlaskConical size={17} />
                افتح المختبر
              </Link>
              <Link
                href="/lessons/first-app-openrouter"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <Rocket size={17} />
                دليل خطوة بخطوة
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
