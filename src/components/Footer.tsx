import Link from "next/link";
import { BrainCircuit, ExternalLink, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-black/25">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white">
              <BrainCircuit size={20} />
            </span>
            <span className="font-bold">معمل الذكاء الاصطناعي</span>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-7 text-slate-400">
            منصة عربية مفتوحة لتعلّم مفاهيم الذكاء الاصطناعي وتطبيقها عملياً:
            دروس مبسطة، مختبر محادثة حي، مكتبة مشاريع، واستوديو وسائط مفتوح
            المصدر.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold text-slate-200">الموقع</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>
              <Link href="/" className="transition hover:text-indigo-300">
                الرئيسية
              </Link>
            </li>
            <li>
              <Link href="/lessons" className="transition hover:text-indigo-300">
                الدروس
              </Link>
            </li>
            <li>
              <Link href="/projects" className="transition hover:text-indigo-300">
                مكتبة المشاريع
              </Link>
            </li>
            <li>
              <Link href="/media" className="transition hover:text-indigo-300">
                استوديو الوسائط
              </Link>
            </li>
            <li>
              <Link href="/playground" className="transition hover:text-indigo-300">
                المختبر التفاعلي
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold text-slate-200">مصادر مفيدة</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>
              <a
                href="https://openrouter.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-indigo-300"
              >
                <ExternalLink size={15} />
                OpenRouter — نماذج مجانية
              </a>
            </li>
            <li>
              <a
                href="https://github.com/trending"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-indigo-300"
              >
                <ExternalLink size={15} />
                GitHub Trending
              </a>
            </li>
            <li>
              <a
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-indigo-300"
              >
                <ExternalLink size={15} />
                توثيق Next.js
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">
        <p className="inline-flex items-center gap-1.5">
          صُنع بشغف للتعلم <Heart size={13} className="text-rose-400" /> — معمل
          الذكاء الاصطناعي © 2026
        </p>
      </div>
    </footer>
  );
}
