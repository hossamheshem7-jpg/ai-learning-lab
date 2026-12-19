# معمل الذكاء الاصطناعي 🧠

منصة عربية تفاعلية (RTL) لتعلّم الذكاء الاصطناعي وتطبيقه عملياً، مبنية بـ **Next.js 16 + Tailwind CSS 4**.

> 🌐 **النسخة الحية:** https://ai-learning-lab-two.vercel.app
> 📦 **المستودع:** https://github.com/hossamheshem7-jpg/ai-learning-lab

## المزايا

- **📚 دروس عربية مبسطة** — 6 دروس كاملة: أساسيات النماذج اللغوية، هندسة الأوامر، RAG، الوكلاء، الضبط الدقيق، وبناء تطبيقك الأول.
- **🧪 مختبر تفاعلي** — محادثة متدفقة (Streaming) مع نماذج مجانية عبر OpenRouter، مع اختيار النموذج وشخصية المساعد وإيقاف التوليد.
- **🗂️ مكتبة مشاريع GitHub** — 12 مشروعاً رائجاً (ديسمبر 2026) مع بحث وتصنيف وترتيب.
- **🎬 استوديو الوسائط** — مكتبة عربية لـ 14 مصدراً مفتوح المصدر لتوليد الصور والفيديو (FLUX، Z-Image، Qwen-Image، Wan 2.2، HunyuanVideo 1.5، LTX-2، ComfyUI…) مع البحث والتصفية حسب النوع والمستوى، والرخصة، ومتطلبات كارت الشاشة، ودليل تشغيل محلي من الصفر.
- **🔒 مفتاح آمن** — نداءات OpenRouter تمر عبر Route Handler في الخادم، والمفتاح لا يصل إلى المتصفح.

## التشغيل

```bash
npm install
npm run dev
```

ثم افتح http://localhost:3000

## إعداد المختبر (OpenRouter)

1. أنشئ مفتاحاً مجانياً من https://openrouter.ai/keys
2. أنشئ ملف `.env.local` بجوار `package.json`:

```env
OPENROUTER_API_KEY=sk-or-...
```

3. أعد تشغيل الخادم (`npm run dev`).

> قائمة النماذج المجانية تُجلب تلقائياً من OpenRouter (كل النماذج ذات السعر 0)، فلا حاجة لتحديث المعرّفات يدوياً.

## بنية المشروع

```
src/
├── app/
│   ├── page.tsx                    # الرئيسية
│   ├── lessons/
│   │   ├── page.tsx                # قائمة الدروس
│   │   └── [slug]/page.tsx         # صفحة الدرس (SSG)
│   ├── projects/page.tsx           # مكتبة المشاريع
│   ├── media/page.tsx              # استوديو الوسائط (نماذج الصور والفيديو)
│   ├── playground/page.tsx         # المختبر التفاعلي
│   └── api/
│       ├── models/route.ts         # النماذج المجانية من OpenRouter
│       └── chat/route.ts           # بروكسي المحادثة المتدفقة
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ChatPlayground.tsx          # واجهة المحادثة (Client)
│   ├── MediaLibrary.tsx            # بحث وتصفية مكتبة الوسائط (Client)
│   └── ProjectsGrid.tsx            # بحث وتصنيف المشاريع (Client)
└── lib/
    ├── lessons.ts                  # محتوى الدروس
    ├── media.ts                    # بيانات نماذج الصور والفيديو المفتوحة
    └── projects.ts                 # بيانات المشاريع
```

## أوامر مفيدة

| الأمر | الوظيفة |
|---|---|
| `npm run dev` | خادم التطوير |
| `npm run build` | بناء الإنتاج |
| `npm start` | تشغيل نسخة الإنتاج |
| `npm run lint` | فحص الكود |

## إضافة دروس جديدة

عدّل `src/lib/lessons.ts` وأضف كائناً جديداً إلى المصفوفة `lessons` — ستُنشأ صفحته تلقائياً لأن صفحات الدروس تُولَّد من البيانات عبر `generateStaticParams`.

## النشر

الموقع منشور على [Vercel](https://vercel.com) والنسخة الحية متاحة على:
**https://ai-learning-lab-two.vercel.app**

- متغير البيئة `OPENROUTER_API_KEY` مضبوط على Vercel لبيئتي Production وPreview.
- رابط مباشر يتم تحديثه يدوياً من الطرفية: `npx vercel --prod`
- وللنشر التلقائي عند كل `git push`، اربط حساب GitHub من:
  https://vercel.com/account/login-connections ثم نفّذ `npx vercel git connect`.
