# معمل الذكاء الاصطناعي 🧠

منصة عربية تفاعلية (RTL) لتعلّم الذكاء الاصطناعي وتطبيقه عملياً، مبنية بـ **Next.js 16 + Tailwind CSS 4**.

> 🌐 **النسخة الحية:** https://ai-learning-lab-two.vercel.app
> 📦 **المستودع:** https://github.com/hossamheshem7-jpg/ai-learning-lab

## المزايا

- **📚 دروس عربية مبسطة** — 6 دروس كاملة: أساسيات النماذج اللغوية، هندسة الأوامر، RAG، الوكلاء، الضبط الدقيق، وبناء تطبيقك الأول.
- **🧪 مختبر تفاعلي** — محادثة متدفقة (Streaming) مع نماذج مجانية عبر OpenRouter، مع اختيار النموذج وشخصية المساعد وإيقاف التوليد.
- **🎨 مولّد ومعدّل صور مجاني** — ولّد صوراً من وصفك عبر FLUX.1 [schnell]، أو ارفع صورة (JPG/PNG/WebP) ليعدّلها FLUX.2 [klein] 4B مع الحفاظ على التكوين، مباشرةً داخل `/media` عبر Cloudflare Workers AI: أمثلة جاهزة، 6 أساليب، 4/6/8 خطوات للتوليد (و4 خطوات ثابتة للتعديل)، تحميل الصورة وإعادة التوليد — دون بطاقة ائتمان وضمن حصة يومية مجانية (10,000 Neurons).
- **🗂️ مكتبة مشاريع GitHub** — 12 مشروعاً رائجاً (ديسمبر 2026) مع بحث وتصنيف وترتيب.
- **🎬 استوديو الوسائط** — مكتبة عربية لـ 14 مصدراً مفتوح المصدر لتوليد الصور والفيديو (FLUX، Z-Image، Qwen-Image، Wan 2.2، HunyuanVideo 1.5، LTX-2، ComfyUI…) مع البحث والتصفية حسب النوع والمستوى، والرخصة، ومتطلبات كارت الشاشة، ودليل تشغيل محلي من الصفر.
- **🔒 مفاتيح آمنة** — نداءات OpenRouter وCloudflare تمر عبر Route Handlers في الخادم، والمفاتيح لا تصل إلى المتصفح.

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

## إعداد مولّد الصور (Cloudflare Workers AI)

1. سجّل في Cloudflare (مجاني، بدون بطاقة) وافتح **Workers & Pages ← Workers AI** ثم زر **Use REST API**.
2. انسخ **Account ID**، وأنشئ **Workers AI API Token** (صلاحيات Read + Edit). استخدم API Token (يبدأ عادةً بـ `cfut_` أو `cfat_`) وليس Global API Key (`cfk_`).
3. أضف القيمتين إلى `.env.local` (انظر `.env.example`):

```env
CLOUDFLARE_ACCOUNT_ID=...
CLOUDFLARE_API_TOKEN=...
```

4. أعد تشغيل الخادم (`npm run dev`).

> الحصة المجانية 10,000 Neurons يومياً وتتجدد عند 00:00 UTC. إن لم تضبط المتغيرين سيعمل الموقع، وسيعرض المولّد رسالة إعداد واضحة بدلاً من الصورة. راجع [توثيق Workers AI REST API](https://developers.cloudflare.com/workers-ai/get-started/rest-api/).

### وضعا المولّد

| الوضع | النموذج | المدخلات | ملاحظات |
|---|---|---|---|
| توليد من وصف | `@cf/black-forest-labs/flux-1-schnell` | JSON: `prompt` و`steps` (1–8، الافتراضي 4) | بدون صورة مرجعية |
| تعديل صورة مرفوعة | `@cf/black-forest-labs/flux-2-klein-4b` | JSON إلى `/api/image`: `prompt` و`image` (Data URL) و`width`/`height` اختياريان (256–1920، الافتراضي 1024×1024) | يُرسل الخادم `multipart/form-data` إلى Cloudflare مع `input_image_0`؛ الخطوات ثابتة 4 |

- عند رفع صورة في الواجهة تُضبط تلقائياً في المتصفح بحيث لا يتجاوز بعدها الأكبر 480 بكسل (أقل من 512×512 المطلوب من Cloudflare) وتُحوَّل إلى JPEG بحجم صغير قبل إرسالها.
- يقبل `/api/image` صور Data URL بصيغة JPEG أو PNG أو WebP فقط، ويتحقق من التوقيع الثنائي وحجم الملف (حتى 1.2MB) وأبعاد الإخراج المطلوبة.
- الصيغة المتوقعة للطلب: `{ prompt, image?, width?, height?, steps? }` — الحقول `width`/`height` تُستخدم في وضع التعديل فقط، و`steps` يُتجاهل عند وجود `image` (لأن النموذج ثابت على 4 خطوات).
- استجابة النجاح: `{ image: "data:image/jpeg;base64,...", meta: { model, mode: "generate" | "edit", steps, ms, width?, height? } }`.
- رموز الأخطاء: `MISSING_KEY` (500)، `BAD_REQUEST` (400)، `RATE_LIMIT` (429)، `TIMEOUT` (504)، `UPSTREAM` (502) — مع ترويسة `Cache-Control: no-store`.
- تكلفة التعديل ضمن حصة Workers AI: نحو 5.37 Neurons لكل مربع إدخال 512×512 + 26.05 Neurons لكل مربع إخراج 512×512 (أي ~110 Neurons لصورة إخراج 1024×1024)، بينما يظل التوليد من الوصف ضمن نفس الحصة اليومية.

> ⚠️ الصورة المرفوعة تُعالج عبر Cloudflare Workers AI ولا يخزّنها الموقع؛ تجنّب رفع صور شديدة الخصوصية.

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
│       ├── chat/route.ts           # بروكسي المحادثة المتدفقة
│       └── image/route.ts          # توليد وتعديل الصور عبر Cloudflare FLUX (يخفي التوكن)
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ChatPlayground.tsx          # واجهة المحادثة (Client)
│   ├── ImageStudio.tsx             # واجهة التوليد والتعديل ورفع الصور (Client)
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

- متغيرات البيئة `OPENROUTER_API_KEY` و`CLOUDFLARE_ACCOUNT_ID` و`CLOUDFLARE_API_TOKEN` مضبوطة على Vercel لبيئات Production وPreview وDevelopment.
- رابط مباشر يتم تحديثه يدوياً من الطرفية: `npx vercel --prod`
- وللنشر التلقائي عند كل `git push`، اربط حساب GitHub من:
  https://vercel.com/account/login-connections ثم نفّذ `npx vercel git connect`.
