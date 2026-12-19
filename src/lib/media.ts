export type MediaKind = "image" | "video" | "tool" | "learn";
export type MediaLevel = "مبتدئ" | "متوسط" | "متقدم";

export type MediaItem = {
  id: string;
  name: string;
  repo: string;
  url: string;
  kind: MediaKind;
  developer: string;
  emoji: string;
  description: string;
  highlights: string[];
  license: string;
  vram: string;
  level: MediaLevel;
  bestFor: string;
};

export const mediaKindLabels: Record<MediaKind, string> = {
  image: "صور",
  video: "فيديو",
  tool: "أدوات",
  learn: "تعلّم",
};

// مكتبة مصادر مفتوحة لتوليد الصور والفيديو — البيانات الأساسية من المستودعات الرسمية على GitHub (ديسمبر 2026)
// ملاحظة: الرخص ومتطلبات الذاكرة تقديرية وقد تتغير مع إصدارات النماذج — راجع README والمستودع الرسمي دائماً.
export const mediaItems: MediaItem[] = [
  // ===================== نماذج الصور =====================
  {
    id: "flux-schnell",
    name: "FLUX.1 [schnell]",
    repo: "black-forest-labs/flux",
    url: "https://github.com/black-forest-labs/flux",
    kind: "image",
    developer: "Black Forest Labs",
    emoji: "⚡",
    description:
      "نموذج الصور الرائد من Black Forest Labs. إصدار [schnell] سريع (4 خطوات فقط) بجودة عالية ومرخّص Apache 2.0 — أفضل نقطة بداية قوية لمولّد صور محلي.",
    highlights: ["4 خطوات توليد", "جودة عالية", "رخصة Apache 2.0"],
    license: "Apache 2.0 (إصدار schnell)",
    vram: "8GB+ مع تكميم — 12GB+ مريح",
    level: "مبتدئ",
    bestFor: "أول صورة قوية بجودة عالية وبأقل خطوات",
  },
  {
    id: "z-image-turbo",
    name: "Z-Image Turbo",
    repo: "Tongyi-MAI/Z-Image",
    url: "https://github.com/Tongyi-MAI/Z-Image",
    kind: "image",
    developer: "Tongyi Lab (Alibaba)",
    emoji: "🎨",
    description:
      "نموذج 6B من مختبر Tongyi (علي بابا) يجمع بين الواقعية والسرعة وتوليد النصوص ثنائية اللغة، باستهلاك ذاكرة أقل من النماذج العملاقة.",
    highlights: ["6B parameters فقط", "واقعية عالية", "سريع على 16GB"],
    license: "Apache 2.0",
    vram: "16GB مستحسن (يعمل مع تفريغ على أقل)",
    level: "متوسط",
    bestFor: "واقعية سريعة على بطاقة 16GB",
  },
  {
    id: "qwen-image",
    name: "Qwen-Image",
    repo: "QwenLM/Qwen-Image",
    url: "https://github.com/QwenLM/Qwen-Image",
    kind: "image",
    developer: "Alibaba Qwen",
    emoji: "✍️",
    description:
      "نموذج 20B متخصص في الصور المعقدة وكتابة النصوص داخل الصورة، مع قدرات تحرير قوية — من أفضل النماذج المفتوحة عند الحاجة لعناوين وتفاصيل دقيقة.",
    highlights: ["كتابة نصوص داخل الصورة", "توليد وتحرير", "20B"],
    license: "Apache 2.0 (الإصدار الأساسي)",
    vram: "24GB+ (أو 16GB مع تكميم وتفريغ)",
    level: "متقدم",
    bestFor: "صور تحمل نصوصاً وعناوين واضحة",
  },
  {
    id: "stable-diffusion",
    name: "Stable Diffusion",
    repo: "Stability-AI/generative-models",
    url: "https://github.com/Stability-AI/generative-models",
    kind: "image",
    developer: "Stability AI",
    emoji: "🧱",
    description:
      "الأب الروحي للصور المفتوحة المصدر: آلاف النماذج المخصصة (LoRA) وأدوات تحكم مثل ControlNet، ومجتمع ضخم يجعل التعلّم أسهل.",
    highlights: ["أضخم مكتبة إضافات", "LoRA وControlNet", "خفيف نسبياً"],
    license: "Stability Community License",
    vram: "6–8GB+ لإصدار SDXL",
    level: "مبتدئ",
    bestFor: "المبتدئ الذي يريد آلاف الإضافات والنماذج",
  },
  {
    id: "hidream-i1",
    name: "HiDream-I1",
    repo: "HiDream-ai/HiDream-I1",
    url: "https://github.com/HiDream-ai/HiDream-I1",
    kind: "image",
    developer: "HiDream.ai",
    emoji: "💎",
    description:
      "نموذج 17B بجودة عالية جداً وترخيص MIT متسامح (يشمل الاستخدام التجاري)، مع إصدارات Full وDev وFast تناسب سرعات وبطاقات مختلفة.",
    highlights: ["رخصة MIT", "جودة عالية", "إصدارات Fast/Dev/Full"],
    license: "MIT",
    vram: "24GB+ (أو 16GB مع تكميم وتفريغ)",
    level: "متقدم",
    bestFor: "أعلى جودة بترخيص متسامح على بطاقة قوية",
  },

  // ===================== نماذج الفيديو =====================
  {
    id: "wan-2-2",
    name: "Wan 2.2",
    repo: "Wan-Video/Wan2.2",
    url: "https://github.com/Wan-Video/Wan2.2",
    kind: "video",
    developer: "Alibaba Wan",
    emoji: "🎬",
    description:
      "أقوى عائلة فيديو مفتوحة المصدر بترخيص Apache 2.0: توليد من النص أو من صورة بدقة 480p/720p، وإصدار TI2V-5B مصمم للبطاقات الاستهلاكية.",
    highlights: ["نص/صورة → فيديو", "رخصة Apache 2.0", "إصدار 5B للبطاقات الاستهلاكية"],
    license: "Apache 2.0",
    vram: "TI2V-5B: 8–12GB — A14B: 24GB+ مع تكميم",
    level: "متوسط",
    bestFor: "أفضل نقطة بداية لفيديو مفتوح المصدر",
  },
  {
    id: "hunyuanvideo-1-5",
    name: "HunyuanVideo 1.5",
    repo: "Tencent-Hunyuan/HunyuanVideo-1.5",
    url: "https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5",
    kind: "video",
    developer: "Tencent",
    emoji: "🌀",
    description:
      "نموذج 8.3B خفيف نسبياً مقارنة بالأجيال السابقة، يولّد فيديو 480p/720p من النص أو الصورة مع ترقية اختيارية إلى 1080p. راجع شروط الترخيص قبل الاستخدام التجاري.",
    highlights: ["8.3B", "نص/صورة → فيديو", "ترقية اختيارية إلى 1080p"],
    license: "Tencent Hunyuan Community License (لا يشمل EU/UK/كوريا الجنوبية)",
    vram: "14GB كحد أدنى مع تفريغ — 16GB+ مستحسن",
    level: "متقدم",
    bestFor: "فيديو عالي الجودة على بطاقة 16GB",
  },
  {
    id: "ltx-2",
    name: "LTX-2",
    repo: "Lightricks/LTX-2",
    url: "https://github.com/Lightricks/LTX-2",
    kind: "video",
    developer: "Lightricks",
    emoji: "🔊",
    description:
      "نموذج فيديو من الجيل الجديد يولّد صورة متحركة مع صوت متزامن في مخرَج واحد، مع مسارات لتوليد الصوت والفيديو معاً. الأوزان تحتاج قبول رخصة المجتمع.",
    highlights: ["فيديو + صوت متزامن", "سريع نسبياً", "أوزان برخصة مجتمع"],
    license: "Apache 2.0 للكود — رخصة مجتمع LTX-2 للأوزان",
    vram: "24GB+ مع تحسينات (يُفضّل 32GB+)",
    level: "متقدم",
    bestFor: "فيديو مع صوت متزامن من نموذج واحد",
  },
  {
    id: "cogvideox",
    name: "CogVideoX",
    repo: "THUDM/CogVideo",
    url: "https://github.com/THUDM/CogVideo",
    kind: "video",
    developer: "Zhipu AI / THUDM",
    emoji: "📹",
    description:
      "عائلة فيديو ناضجة بإصدارين 2B و5B، تدعم النص والصورة إلى فيديو، وتعمل على بطاقات متوسطة باستخدام التكميم والتفريغ.",
    highlights: ["إصدارات 2B و5B", "نص/صورة → فيديو", "مناسب للبطاقات المتوسطة"],
    license: "2B: Apache 2.0 — 5B: CogVideoX License",
    vram: "2B: 8GB+ مع تفريغ — 5B: 12GB+ مع تكميم",
    level: "متوسط",
    bestFor: "فيديو على بطاقات متوسطة الحجم",
  },
  {
    id: "open-sora",
    name: "Open-Sora",
    repo: "hpcaitech/Open-Sora",
    url: "https://github.com/hpcaitech/Open-Sora",
    kind: "video",
    developer: "HPC-AI Tech",
    emoji: "🎞️",
    description:
      "منصة مفتوحة لتوليد الفيديو تشمل الكود والأوزان ووصفات التدريب — الخيار الأفضل لفهم كيف يُبنى نموذج فيديو من الصفر.",
    highlights: ["كود تدريب كامل", "شرح معماري", "للتعلّم والبحث"],
    license: "Apache 2.0",
    vram: "يُفضّل 24GB+ أو GPU سحابي",
    level: "متقدم",
    bestFor: "تعلّم كيف يُبنى نموذج فيديو من الصفر",
  },

  // ===================== الأدوات =====================
  {
    id: "comfyui",
    name: "ComfyUI",
    repo: "comfyanonymous/ComfyUI",
    url: "https://github.com/comfyanonymous/ComfyUI",
    kind: "tool",
    developer: "Comfy Org / المجتمع",
    emoji: "🧩",
    description:
      "الواجهة الأكثر استخداماً لتشغيل نماذج الصور والفيديو محلياً: عُقد مرئية بدل الكود، قوالب جاهزة، ونسخة Windows محمولة لا تحتاج تثبيتاً.",
    highlights: ["واجهة عقد مرئية", "يدعم كل النماذج تقريباً", "نسخة Windows محمولة"],
    license: "GPL-3.0",
    vram: "حسب النموذج المشغَّل",
    level: "مبتدئ",
    bestFor: "تشغيل كل النماذج بواجهة مرئية بدون برمجة",
  },
  {
    id: "diffusers",
    name: "Hugging Face Diffusers",
    repo: "huggingface/diffusers",
    url: "https://github.com/huggingface/diffusers",
    kind: "tool",
    developer: "Hugging Face",
    emoji: "🐍",
    description:
      "مكتبة بايثون رسمية لتشغيل نماذج الانتشار (صور وفيديو وصوت) وتدريبها بأكواد قصيرة، مع توثيق وأمثلة ضخمة.",
    highlights: ["مكتبة Python", "توليد وتدريب", "توثيق شامل"],
    license: "Apache 2.0",
    vram: "حسب النموذج المشغَّل",
    level: "متوسط",
    bestFor: "المبرمج الذي يريد التحكم الكامل بالكود",
  },

  // ===================== التعلّم =====================
  {
    id: "hf-diffusion-course",
    name: "Diffusion Models Course",
    repo: "huggingface/diffusion-models-class",
    url: "https://github.com/huggingface/diffusion-models-class",
    kind: "learn",
    developer: "Hugging Face",
    emoji: "🎓",
    description:
      "دورة عملية من Hugging Face تشرح نماذج الانتشار من النظرية إلى التطبيق عبر دفاتر تفاعلية قابلة للتشغيل مباشرة.",
    highlights: ["4 وحدات تطبيقية", "دفاتر Colab", "من النظرية إلى الكود"],
    license: "مفتوح المصدر",
    vram: "Google Colab مجاني (أو GPU اختياري)",
    level: "متوسط",
    bestFor: "فهم نظرية Diffusion وتطبيقها خطوة بخطوة",
  },
  {
    id: "ms-generative-ai",
    name: "Generative AI for Beginners",
    repo: "microsoft/generative-ai-for-beginners",
    url: "https://github.com/microsoft/generative-ai-for-beginners",
    kind: "learn",
    developer: "Microsoft",
    emoji: "📘",
    description:
      "منهج مجاني من Microsoft يشرح الذكاء الاصطناعي التوليدي خطوة بخطوة مع أمثلة وأكواد، مناسب لبناء أساس شامل قبل الغوص في الصور والفيديو.",
    highlights: ["دروس عملية", "أكواد جاهزة", "مجاني بالكامل"],
    license: "MIT",
    vram: "لا يحتاج GPU — للتعلّم",
    level: "مبتدئ",
    bestFor: "أساس شامل في الذكاء الاصطناعي التوليدي",
  },
];
