import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clapperboard,
  Cloud,
  Code2,
  Cpu,
  Film,
  FlaskConical,
  GraduationCap,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  Monitor,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import MediaLibrary from "@/components/MediaLibrary";
import ImageStudio from "@/components/ImageStudio";
import { mediaItems } from "@/lib/media";

export const metadata: Metadata = {
  title: "استوديو الوسائط",
  description:
    "ولّد صوراً مجاناً داخل الموقع عبر FLUX.1 [schnell]، أو ارفع صورة لتعديلها عبر FLUX.2 [klein] 4B على Cloudflare Workers AI، واستكشف مكتبة عربية لنماذج الصور والفيديو المفتوحة المصدر: FLUX وZ-Image وQwen-Image وWan 2.2 وHunyuanVideo وLTX-2 مع أدلة التشغيل المحلي ومتطلبات كارت الشاشة.",
  keywords: [
    "مولّد صور مجاني",
    "تعديل الصور بالذكاء الاصطناعي",
    "رفع صورة وتعديلها",
    "توليد الصور بالذكاء الاصطناعي",
    "FLUX schnell",
    "FLUX.2 klein",
    "Cloudflare Workers AI",
    "توليد الصور",
    "توليد الفيديو",
    "نماذج مفتوحة المصدر",
    "FLUX",
    "Wan 2.2",
    "ComfyUI",
    "Stable Diffusion",
  ],
};

const countByKind = (kind: string) =>
  mediaItems.filter((m) => m.kind === kind).length;

const stats = [
  {
    icon: ImageIcon,
    value: countByKind("image"),
    label: "نماذج صور مفتوحة",
    color: "text-sky-300",
  },
  {
    icon: Film,
    value: countByKind("video"),
    label: "نماذج فيديو مفتوحة",
    color: "text-fuchsia-300",
  },
  {
    icon: Wrench,
    value: countByKind("tool"),
    label: "أدوات ومكتبات",
    color: "text-emerald-300",
  },
  {
    icon: GraduationCap,
    value: countByKind("learn"),
    label: "مصادر تعلّم مجانية",
    color: "text-amber-300",
  },
];

const honesty = [
  {
    icon: CheckCircle2,
    color: "text-emerald-300",
    border: "border-emerald-400/20 bg-emerald-500/[0.05]",
    title: "محلياً على جهازك — مجاني بلا حدود",
    text: "بعد تحميل النموذج مرة واحدة، تولّد ما تشاء بدون إنترنت ولا اشتراك — تحتاج فقط كارت شاشة قوياً. هذه المكتبة وأدلتها هي طريقك لذلك.",
  },
  {
    icon: Cloud,
    color: "text-sky-300",
    border: "border-sky-400/20 bg-sky-500/[0.05]",
    title: "Cloudflare Workers AI — توليد وتعديل بحدود",
    text: "10,000 Neurons يومياً مجاناً وبدون بطاقة، وتشمل توليد الصور عبر FLUX.1 [schnell] وتعديل الصور المرفوعة عبر FLUX.2 [klein] 4B — وهما ما يشغّلان الاستوديو أعلاه. الحصة يومية وتتجدد عند الساعة 00:00 UTC.",
  },
  {
    icon: Sparkles,
    color: "text-violet-300",
    border: "border-violet-400/20 bg-violet-500/[0.05]",
    title: "OpenRouter — نماذج Gemini وGPT المدفوعة",
    text: "كل نماذج الصور والفيديو على OpenRouter (مثل Gemini Nano Banana وGPT Image وGemini Omni للفيديو) مدفوعة. نفس مفتاحك الحالي يكفي بعد شحن رصيد.",
  },
  {
    icon: AlertTriangle,
    color: "text-amber-300",
    border: "border-amber-400/20 bg-amber-500/[0.05]",
    title: "Gemini وChatGPT — مجاني داخل التطبيق فقط",
    text: "الاستخدام المجاني محدود يومياً داخل تطبيقاتها نفسها، ولا يوجد API مجاني رسمي لتوليد الصور والفيديو يمكن تضمينه في موقعك. تجنّب أي «API مجاني» غير رسمي.",
  },
];

const vramTiers = [
  {
    label: "6–8 GB",
    color: "border-sky-400/30 bg-sky-500/10 text-sky-200",
    models: "SDXL، FLUX.1 [schnell] مع تكميم، Wan 2.2 TI2V-5B بدقة منخفضة",
  },
  {
    label: "12–16 GB",
    color: "border-violet-400/30 bg-violet-500/10 text-violet-200",
    models: "Z-Image Turbo، HunyuanVideo 1.5 مع تفريغ، CogVideoX",
  },
  {
    label: "24 GB+",
    color: "border-amber-400/30 bg-amber-500/10 text-amber-200",
    models: "Qwen-Image، HiDream-I1، Wan 2.2 A14B مع تكميم، LTX-2",
  },
];

const diffusersCode = `import torch
from diffusers import FluxPipeline

pipe = FluxPipeline.from_pretrained(
    "black-forest-labs/FLUX.1-schnell",
    torch_dtype=torch.bfloat16,
).to("cuda")

image = pipe(
    "A cozy library on a rainy night, cinematic lighting",
    num_inference_steps=4,
    guidance_scale=0.0,
).images[0]
image.save("first-image.png")`;

export default function MediaPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      {/* ===== Hero ===== */}
      <div className="mb-10 max-w-3xl">
        <span className="chip border-fuchsia-400/30 bg-fuchsia-500/10 text-fuchsia-200">
          <Clapperboard size={14} />
          استوديو الوسائط — مصادر مفتوحة
        </span>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
          ولّد <span className="text-gradient">الصور والفيديو</span> مجاناً…
          هنا وعلى جهازك
        </h1>
        <p className="mt-4 text-sm leading-8 text-slate-400 sm:text-base">
          ولّد صورة من وصفك أو ارفع صورة لتعديلها{" "}
          <span className="font-bold text-slate-200">
            مجاناً مباشرةً داخل الصفحة
          </span>{" "}
          عبر FLUX.1 [schnell] وFLUX.2 [klein] 4B على Cloudflare Workers AI، ثم
          استكشف مكتبة عربية منتقاة لأفضل النماذج المفتوحة المصدر: FLUX
          وZ-Image وQwen-Image للصور، وWan 2.2 وHunyuanVideo وLTX-2 للفيديو — مع
          الرخص ومتطلبات كارت الشاشة ودليل تشغيل محلي من الصفر.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="#generator"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-fuchsia-500 to-indigo-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-fuchsia-600/25 transition hover:brightness-110"
          >
            <Sparkles size={17} />
            ولّد أو عدّل صورتك مجاناً
          </a>
          <a
            href="#library"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-slate-100 transition hover:border-indigo-400/40 hover:bg-indigo-500/10"
          >
            <Layers size={17} />
            استعرض المكتبة
          </a>
        </div>
      </div>

      <div className="mb-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="card flex flex-col items-center gap-1.5 px-3 py-4 text-center"
          >
            <s.icon size={18} className={s.color} />
            <span className="text-xl font-extrabold">{s.value}</span>
            <span className="text-xs text-slate-400">{s.label}</span>
          </div>
        ))}
      </div>

      {/* ===== مولّد الصور المجاني ===== */}
      <section id="generator" className="mb-16 scroll-mt-24">
        <div className="mb-7 max-w-3xl">
          <span className="chip border-fuchsia-400/30 bg-fuchsia-500/10 text-fuchsia-200">
            <Sparkles size={14} />
            مولّد ومعدّل الصور المجاني — يعمل الآن
          </span>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            ولّد صورة من وصفك{" "}
            <span className="text-gradient">أو عدّل صورة ترفعها</span> مجاناً
            وفي ثوانٍ
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-8 text-slate-400">
            اكتب وصفاً بالعربية أو الإنجليزية واختر الأسلوب وعدد الخطوات
            ليرسمها FLUX.1 [schnell]، أو ارفع صورة (JPG أو PNG أو WebP) ليعدّلها
            FLUX.2 [klein] 4B مع الحفاظ على التكوين — كل ذلك عبر Cloudflare
            Workers AI دون بطاقة ائتمان وضمن حصة يومية مجانية. الصورة المرفوعة
            تُضبط تلقائياً على أقل من 512×512 قبل الإرسال.
          </p>
        </div>
        <ImageStudio />
      </section>

      {/* ===== الحقيقة أولاً ===== */}
      <section className="mb-16">
        <div className="card relative overflow-hidden p-6 sm:p-8">
          <div className="pointer-events-none absolute -end-20 -top-20 h-56 w-56 rounded-full bg-amber-500/10 blur-[90px]" />
          <div className="relative">
            <h2 className="inline-flex items-center gap-2 text-xl font-extrabold sm:text-2xl">
              <ShieldCheck size={22} className="text-amber-300" />
              قبل أن تبدأ: أين «المجاني» فعلاً؟
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-8 text-slate-400">
              فحصنا واجهات Gemini وChatGPT وOpenRouter وPollinations. الخلاصة:{" "}
              <span className="font-bold text-slate-200">
                لا توجد حالياً API مجانية موثوقة لتوليد الصور والفيديو من هذه
                الخدمات
              </span>
              ؛ المجاني لها داخل تطبيقاتها بحدود يومية فقط. إليك البدائل الحقيقية
              التي يمكنك الاعتماد عليها:
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {honesty.map((h) => (
                <div
                  key={h.title}
                  className={`rounded-2xl border p-5 ${h.border}`}
                >
                  <h3 className="flex items-start gap-2.5 text-sm font-bold leading-7 text-slate-100">
                    <h.icon
                      size={18}
                      className={`mt-1 shrink-0 ${h.color}`}
                    />
                    {h.title}
                  </h3>
                  <p className="mt-2 text-xs leading-7 text-slate-400">
                    {h.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== المكتبة ===== */}
      <section id="library" className="scroll-mt-24">
        <div className="mb-8">
          <span className="chip border-indigo-400/30 bg-indigo-500/10 text-indigo-200">
            <Layers size={14} />
            المكتبة
          </span>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            نماذج وأدوات <span className="text-gradient">مفتوحة المصدر</span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-400">
            ابحث وصنّف حسب النوع والمستوى. كل بطاقة تفتح مستودع GitHub الرسمي، مع
            الرخصة والمتطلبات التقريبية. المستويات إرشادية: «مبتدئ» يعني تجربة
            أسهل، و«متقدم» يعني تحتاج خبرة أو بطاقة أقوى.
          </p>
        </div>

        <MediaLibrary />

        <p className="mt-5 flex items-start gap-2 text-xs leading-6 text-slate-500">
          <Lightbulb size={14} className="mt-1 shrink-0 text-amber-300/70" />
          الرخص ومتطلبات الذاكرة تقديرية وقد تتغير مع إصدارات النماذج — راجع دائماً
          ملف README والرخصة في المستودع الرسمي قبل الاستخدام التجاري.
        </p>
      </section>

      {/* ===== دليل التشغيل ===== */}
      <section id="guide" className="mt-20 scroll-mt-24">
        <div className="mb-8 max-w-2xl">
          <span className="chip border-cyan-400/30 bg-cyan-500/10 text-cyan-200">
            <Terminal size={14} />
            دليل عملي
          </span>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            من الصفر إلى أول صورة أو فيديو{" "}
            <span className="text-gradient">على جهازك</span>
          </h2>
          <p className="mt-3 text-sm leading-8 text-slate-400">
            لا تحتاج خبرة برمجية: هذه الخطوات الأربع تكفي لتشغيل النماذج المفتوحة
            محلياً على ويندوز عبر ComfyUI.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* الخطوة 1 */}
          <div className="card min-w-0 p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-500 text-white shadow-lg">
                <Monitor size={20} />
              </span>
              <span className="chip border-sky-400/25 bg-sky-500/10 text-sky-200">
                الخطوة 1
              </span>
            </div>
            <h3 className="mt-4 text-lg font-bold">
              اعرف قوة كارت الشاشة أولاً
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-400">
              اضغط <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs text-cyan-300">Ctrl+Shift+Esc</code>{" "}
              لفتح «إدارة المهام» ثم تبويب الأداء ← GPU. اقرأ قيمة{" "}
              <span className="font-bold text-slate-200">Dedicated GPU Memory</span>{" "}
              — هذه هي الـ VRAM التي تحدد النماذج المناسبة لك:
            </p>
            <div className="mt-4 space-y-2.5">
              {vramTiers.map((t) => (
                <div
                  key={t.label}
                  className="flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:flex-nowrap"
                >
                  <span
                    className={`shrink-0 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-bold ${t.color}`}
                    dir="ltr"
                  >
                    {t.label}
                  </span>
                  <span className="text-xs leading-6 text-slate-300">
                    {t.models}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] leading-6 text-slate-500">
              تقديرات تقريبية — تعتمد على الدقة ودرجة التكميم وهندسة البطاقة.
            </p>
          </div>

          {/* الخطوة 2 */}
          <div className="card min-w-0 p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg">
                <Terminal size={20} />
              </span>
              <span className="chip border-emerald-400/25 bg-emerald-500/10 text-emerald-200">
                الخطوة 2
              </span>
            </div>
            <h3 className="mt-4 text-lg font-bold">
              ثبّت ComfyUI (نسخة ويندوز محمولة)
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-400">
              افتح{" "}
              <a
                href="https://github.com/comfyanonymous/ComfyUI/releases"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-indigo-300 underline underline-offset-4 transition hover:text-indigo-200"
              >
                صفحة إصدارات ComfyUI
              </a>{" "}
              وحمّل حزمة Windows Portable، ثم فك الضغط وشغّل ملف التشغيل:
            </p>
            <pre className="code-block mt-4" dir="ltr">
              {`run_nvidia_gpu.bat`}
            </pre>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              افتح المتصفح على{" "}
              <code
                dir="ltr"
                className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs text-cyan-300"
              >
                http://127.0.0.1:8188
              </code>{" "}
              وستظهر الواجهة. لباقي البطاقات (AMD/Intel) راجع ملفات التشغيل داخل
              الحزمة أو README.
            </p>
          </div>

          {/* الخطوة 3 */}
          <div className="card min-w-0 p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg">
                <Cpu size={20} />
              </span>
              <span className="chip border-violet-400/25 bg-violet-500/10 text-violet-200">
                الخطوة 3
              </span>
            </div>
            <h3 className="mt-4 text-lg font-bold">حمّل النموذج المناسب</h3>
            <p className="mt-2 text-sm leading-7 text-slate-400">
              من بطاقة النموذج في المكتبة أعلاه، افتح GitHub ثم Hugging Face
              وحمّل الأوزان. ضع نماذج الصور (Checkpoint) في المجلد:
            </p>
            <pre className="code-block mt-4" dir="ltr">
              {`ComfyUI/models/checkpoints`}
            </pre>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              أما نماذج الفيديو فتوضع في مجلداتها حسب README الخاص بكل نموذج
              (عادةً{" "}
              <code
                dir="ltr"
                className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-[11px] text-cyan-300"
              >
                diffusion_models
              </code>
              {" "}و{" "}
              <code
                dir="ltr"
                className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-[11px] text-cyan-300"
              >
                text_encoders
              </code>
              {" "}و{" "}
              <code
                dir="ltr"
                className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-[11px] text-cyan-300"
              >
                vae
              </code>
              ). ابدأ بـ FLUX.1 [schnell] أو SDXL للصور، وWan 2.2 TI2V-5B للفيديو
              إن كانت بطاقتك 8–12GB.
            </p>
          </div>

          {/* الخطوة 4 */}
          <div className="card min-w-0 p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-lg">
                <Rocket size={20} />
              </span>
              <span className="chip border-amber-400/25 bg-amber-500/10 text-amber-200">
                الخطوة 4
              </span>
            </div>
            <h3 className="mt-4 text-lg font-bold">أول توليد في دقيقة</h3>
            <p className="mt-2 text-sm leading-7 text-slate-400">
              اختر Workflow جاهزاً من القوالب أو من أمثلة README، واكتب وصفاً
              تفصيلياً يجمع: الموضوع + الأسلوب + الإضاءة + زاوية الكاميرا. للصور
              السريعة استخدم 4–8 خطوات، وللفيديو ابدأ بـ 3–5 ثوانٍ ودقة منخفضة ثم
              ارفع تدريجياً.
            </p>
            <pre className="code-block mt-4" dir="ltr">
              {`A cozy Arabic-style library at night, warm lanterns,
rain outside the window, cinematic lighting, 35mm photo`}
            </pre>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              الوصف بالإنجليزية غالباً يعطي أدق نتيجة مع معظم النماذج الحالية.
            </p>
          </div>
        </div>

        {/* ===== للمبرمجين ===== */}
        <div className="card mt-6 grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="min-w-0">
            <span className="chip border-cyan-400/30 bg-cyan-500/10 text-cyan-200">
              <Code2 size={14} />
              للمبرمجين
            </span>
            <h3 className="mt-4 text-xl font-extrabold">
              أول صورة بـ Diffusers في أسطر قليلة
            </h3>
            <p className="mt-3 text-sm leading-8 text-slate-400">
              إن كنت تفضّل بايثون على الواجهات الرسومية، ثبّت الحزم ثم شغّل المثال
              المجاور. يتطلب بطاقة NVIDIA مع PyTorch بدعم CUDA (أو عدّل السطر
              الأخير للتفريغ على المعالج إن كانت الذاكرة محدودة).
            </p>
            <pre className="code-block mt-4" dir="ltr">
              {`pip install torch diffusers transformers accelerate`}
            </pre>
          </div>
          <pre className="code-block" dir="ltr">
            {diffusersCode}
          </pre>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="mt-16">
        <div className="relative overflow-hidden rounded-3xl border border-fuchsia-400/25 bg-gradient-to-l from-fuchsia-600/20 via-indigo-600/15 to-cyan-500/10 p-8 text-center sm:p-10">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative">
            <span className="text-4xl">🎬</span>
            <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
              جاهز لأول صورة أو مقطع فيديو؟
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-slate-300">
              ولّد صورتك الأولى أو عدّل صورة ترفعها مجاناً{" "}
              <a
                href="#generator"
                className="font-bold text-white underline underline-offset-4 transition hover:text-fuchsia-200"
              >
                من الاستوديو أعلى الصفحة
              </a>
              ، ثم ابدأ بنموذج خفيف يناسب بطاقتك لتوليد الصور والفيديو محلياً
              بلا حدود، أو جرّب المحادثة مع النماذج المجانية في المختبر.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#generator"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 shadow-xl transition hover:bg-fuchsia-50"
              >
                <Sparkles size={17} />
                جرّب المولّد
              </a>
              <a
                href="#library"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                استعرض المكتبة
                <ArrowLeft size={16} />
              </a>
              <Link
                href="/playground"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <FlaskConical size={17} />
                افتح المختبر
              </Link>
              <Link
                href="/lessons"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <BookOpen size={17} />
                أكمل الدروس
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
