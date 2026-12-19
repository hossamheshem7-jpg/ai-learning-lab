import type { Metadata } from "next";
import { FlaskConical, KeyRound } from "lucide-react";
import ChatPlayground from "@/components/ChatPlayground";

export const metadata: Metadata = {
  title: "المختبر التفاعلي",
  description:
    "تحدّث مع نماذج ذكاء اصطناعي مجانية مباشرة من المتصفح عبر OpenRouter، وبدّل بين النماذج وقارن الإجابات.",
};

export default function PlaygroundPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <span className="chip border-cyan-400/30 bg-cyan-500/10 text-cyan-200">
          <FlaskConical size={14} />
          مختبر حي
        </span>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
          جرّب النماذج <span className="text-gradient">بنفسك الآن</span>
        </h1>
        <p className="mt-4 text-sm leading-8 text-slate-400 sm:text-base">
          اختر نموذجاً مجانياً، اختر شخصية المساعد، وابدأ المحادثة. غيّر
          النموذج في منتصف المحادثة ولاحظ الفرق في الأسلوب والسرعة.
        </p>
      </div>

      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/[0.08] p-4 text-sm leading-8 text-amber-100/90">
        <KeyRound size={18} className="mt-1.5 shrink-0 text-amber-300" />
        <div>
          <span className="font-bold">قبل أن تبدأ:</span> يحتاج المختبر إلى
          مفتاح OpenRouter مجاني في ملف{" "}
          <code
            dir="ltr"
            className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs text-cyan-300"
          >
            .env.local
          </code>{" "}
          بصيغة{" "}
          <code
            dir="ltr"
            className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs text-cyan-300"
          >
            OPENROUTER_API_KEY=sk-or-...
          </code>
          . التفاصيل كاملة في الدرس السادس من صفحة الدروس.
        </div>
      </div>

      <ChatPlayground />
    </div>
  );
}
