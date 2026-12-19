export type Repo = {
  name: string;
  url: string;
  description: string;
  stars: number;
  weekly: number;
  language: string;
  category: string;
  emoji: string;
};

export const categories = [
  "الكل",
  "وكلاء",
  "استدلال محلي",
  "أدوات مطورين",
  "بيانات ومراقبة",
  "نماذج متخصصة",
  "أمن سيبراني",
] as const;

export const categoryColors: Record<string, string> = {
  "وكلاء": "bg-indigo-500/15 text-indigo-300 border-indigo-400/25",
  "استدلال محلي": "bg-emerald-500/15 text-emerald-300 border-emerald-400/25",
  "أدوات مطورين": "bg-cyan-500/15 text-cyan-300 border-cyan-400/25",
  "بيانات ومراقبة": "bg-amber-500/15 text-amber-300 border-amber-400/25",
  "نماذج متخصصة": "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/25",
  "أمن سيبراني": "bg-rose-500/15 text-rose-300 border-rose-400/25",
};

// بيانات مأخوذة من صفحة GitHub Trending (الأسبوعي) — ديسمبر 2026
export const repos: Repo[] = [
  {
    name: "NousResearch/hermes-agent",
    url: "https://github.com/NousResearch/hermes-agent",
    description:
      "الوكيل الذكي الذي «ينمو معك» — من أشهر مشاريع الوكلاء مفتوحة المصدر وأكثرها نجوماً في 2026.",
    stars: 274344,
    weekly: 3924,
    language: "Python",
    category: "وكلاء",
    emoji: "🧭",
  },
  {
    name: "stablyai/orca",
    url: "https://github.com/stablyai/orca",
    description:
      "شغّل أسطولاً من البوتات باشتراكك الخاص (Claude Code، Codex، وغيرها) عبر سطح المكتب والجوال وبيئات تشغيل بعيدة.",
    stars: 195001,
    weekly: 19242,
    language: "TypeScript",
    category: "وكلاء",
    emoji: "🐋",
  },
  {
    name: "koala73/worldmonitor",
    url: "https://github.com/koala73/worldmonitor",
    description:
      "لوحة استخبارات عالمية لحظية ومفتوحة المصدر: جيوسياسة، صراعات، ممرات شحن، أسواق ومخاطر دول — مع MCP server.",
    stars: 95632,
    weekly: 2963,
    language: "TypeScript",
    category: "بيانات ومراقبة",
    emoji: "🌍",
  },
  {
    name: "shanraisshan/claude-code-best-practice",
    url: "https://github.com/shanraisshan/claude-code-best-practice",
    description:
      "من «vibe coding» إلى هندسة الوكلاء: أفضل ممارسات عملية لاستخدام وكلاء البرمجة بفعالية.",
    stars: 73745,
    weekly: 3360,
    language: "HTML",
    category: "أدوات مطورين",
    emoji: "🛠️",
  },
  {
    name: "shiyu-coder/Kronos",
    url: "https://github.com/shiyu-coder/Kronos",
    description:
      "نموذج أساسي (Foundation Model) مفتوح لـ «لغة الأسواق المالية» — تحليل وتوقّع أنماط السلاسل الزمنية.",
    stars: 50182,
    weekly: 1406,
    language: "Python",
    category: "نماذج متخصصة",
    emoji: "📈",
  },
  {
    name: "mksglu/context-mode",
    url: "https://github.com/mksglu/context-mode",
    description:
      "إضافة مجانية تُخرج مخرجات الأدوات من نافذة سياق وكيل البرمجة (بحث SQLite FTS5): 99% أقل بايتات في السياق.",
    stars: 42604,
    weekly: 6346,
    language: "JavaScript",
    category: "أدوات مطورين",
    emoji: "🧩",
  },
  {
    name: "langbot-app/LangBot",
    url: "https://github.com/langbot-app/LangBot",
    description:
      "وكلاء ذكاء اصطناعي يعملون داخل دردشاتك: واتساب، تيليجرام، ديسكورد، سلاك وغيرها — متكامل مع DeepSeek وClaude وOllama.",
    stars: 25892,
    weekly: 3197,
    language: "Python",
    category: "وكلاء",
    emoji: "💬",
  },
  {
    name: "magnitudedev/magnitude",
    url: "https://github.com/magnitudedev/magnitude",
    description:
      "محرك استدلال مفتوح يوزّع النموذج على GPU وRAM وSSD ليعمل على حواسيب Mac وPC اليومية، بشرائح أي شركة.",
    stars: 22458,
    weekly: 4978,
    language: "Rust",
    category: "استدلال محلي",
    emoji: "⚡",
  },
  {
    name: "BitterSecurity/Decepticon",
    url: "https://github.com/BitterSecurity/Decepticon",
    description:
      "وكيل اختراق ذاتي (Autonomous Hacking Agent) للفريق الأحمر — من أسرع المشاريع نمواً هذا الأسبوع.",
    stars: 20118,
    weekly: 8898,
    language: "Python",
    category: "أمن سيبراني",
    emoji: "🛡️",
  },
  {
    name: "openai/plugins",
    url: "https://github.com/openai/plugins",
    description:
      "الإضافات الرسمية من OpenAI — مرجع عملي لبناء إضافات وتوسيعات حول منصتهم.",
    stars: 12091,
    weekly: 3250,
    language: "JavaScript",
    category: "أدوات مطورين",
    emoji: "🔌",
  },
  {
    name: "jesdga95/basalt",
    url: "https://github.com/jesdga95/basalt",
    description:
      "محرك استدلال محلي مُحسَّن لشرائح NVIDIA Blackwell — لتشغيل النماذج بسرعة أعلى على عتادك.",
    stars: 8366,
    weekly: 2300,
    language: "C++",
    category: "استدلال محلي",
    emoji: "🪨",
  },
  {
    name: "Leonxlnx/cinetic",
    url: "https://github.com/Leonxlnx/cinetic",
    description:
      "أفلام إطلاق سينمائية وتصميم حركة يُولَّد من الكود ويُخرج عبر وكيل البرمجة الخاص بك.",
    stars: 4287,
    weekly: 1599,
    language: "TypeScript",
    category: "أدوات مطورين",
    emoji: "🎬",
  },
];

export function formatCount(n: number): string {
  if (n >= 1000) {
    return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return String(n);
}
