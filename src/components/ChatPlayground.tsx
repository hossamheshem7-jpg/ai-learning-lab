"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Bot,
  Eraser,
  ExternalLink,
  KeyRound,
  Loader2,
  Send,
  Sparkles,
  Square,
  User,
} from "lucide-react";

type Model = {
  id: string;
  name: string;
  context: number | null;
};

type Msg = {
  role: "user" | "assistant";
  content: string;
};

type ChatError =
  | { type: "missing_key"; message: string }
  | { type: "other"; message: string };

const PRESETS = [
  {
    id: "general",
    label: "مساعد عام",
    emoji: "✨",
    system:
      "أنت مساعد ذكي مفيد ودقيق. أجب باللغة العربية بلغة واضحة ومباشرة، واذكر عدم تأكدك إن لم تكن متأكداً.",
  },
  {
    id: "teacher",
    label: "معلم مبسّط",
    emoji: "🎓",
    system:
      "أنت معلم صبور للمبتدئين تماماً. اشرح المفاهيم الصعبة بأمثلة من الحياة اليومية، وبخطوات قصيرة مرقمة، وفي النهاية اطرح سؤالاً سريعاً للتأكد من الفهم.",
  },
  {
    id: "coder",
    label: "مبرمج",
    emoji: "💻",
    system:
      "أنت مهندس برمجيات خبير. أجب بالأكواد مع شرح موجز، واذكر المتطلبات والحالات الحافية والتحذيرات المهمة، واستخدم كتل كود مع تحديد اللغة.",
  },
  {
    id: "writer",
    label: "محرر نصوص",
    emoji: "✍️",
    system:
      "أنت محرر لغوي عربي محترف. أعد صياغة النصوص بأسلوب واضح وجذاب، وحافظ على المعنى، واقترح عنواناً بديلاً عند المناسبة.",
  },
] as const;

const SUGGESTIONS = [
  "اشرح لي كيف يعمل النموذج اللغوي بأبسط طريقة ممكنة",
  "اكتب لي خطة تعلّم عملية للذكاء الاصطناعي في 30 يوماً",
  "ما الفرق بين RAG والضبط الدقيق (Fine-tuning)؟",
  "أعطني 5 أفكار مشاريع صغيرة أستطيع بناءها هذا الأسبوع",
];

export default function ChatPlayground() {
  const [models, setModels] = useState<Model[]>([]);
  const [modelsSource, setModelsSource] = useState<string | null>(null);
  const [modelsError, setModelsError] = useState(false);
  const [model, setModel] = useState("");
  const [presetId, setPresetId] = useState<(typeof PRESETS)[number]["id"]>("general");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<ChatError | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const preset = useMemo(
    () => PRESETS.find((p) => p.id === presetId) ?? PRESETS[0],
    [presetId],
  );

  // تحميل النماذج المجانية من الخادم
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/models");
        const data = (await res.json()) as {
          models?: Model[];
          source?: string;
        };
        if (cancelled) return;
        const list = data.models ?? [];
        setModels(list);
        setModelsSource(data.source ?? null);
        if (list.length > 0) setModel(list[0].id);
      } catch {
        if (!cancelled) setModelsError(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // تمرير تلقائي لأسفل المحادثة
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isStreaming]);

  async function send(textArg?: string) {
    const content = (textArg ?? input).trim();
    if (!content || isStreaming || !model) return;

    setError(null);
    setInput("");

    const history: Msg[] = [...messages, { role: "user", content }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: preset.system },
            ...history.map((m) => ({ role: m.role, content: m.content })),
          ],
        }),
      });

      const contentType = res.headers.get("content-type") ?? "";

      if (!res.ok || !contentType.includes("text/event-stream")) {
        let code = "";
        let message = "تعذر إكمال الطلب، حاول مرة أخرى.";
        try {
          const data = (await res.json()) as { error?: string };
          code = data.error ?? "";
          if (code && code !== "MISSING_KEY" && code !== "BAD_REQUEST") {
            message = code;
          }
        } catch {
          // ignore parse errors
        }

        if (code === "MISSING_KEY") {
          setError({ type: "missing_key", message: "" });
        } else {
          setError({ type: "other", message });
        }
        setMessages(history);
        return;
      }

      if (!res.body) throw new Error("استجابة فارغة من الخادم");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let full = "";

      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line.startsWith("data:")) continue;

          const payload = line.slice(5).trim();
          if (!payload || payload === "[DONE]") continue;

          try {
            const json = JSON.parse(payload) as {
              choices?: Array<{ delta?: { content?: string } }>;
              error?: { message?: string };
            };

            if (json.error?.message) {
              setError({ type: "other", message: json.error.message });
              continue;
            }

            const delta = json.choices?.[0]?.delta?.content;
            if (delta) {
              full += delta;
              setMessages([...history, { role: "assistant", content: full }]);
            }
          } catch {
            // سطر غير مكتمل — نتجاهله
          }
        }
      }

      if (!full) {
        setMessages([
          ...history,
          {
            role: "assistant",
            content:
              "⚠️ لم يصل أي نص من النموذج. جرّب نموذجاً آخر أو أعد المحاولة.",
          },
        ]);
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") {
        // المستخدم أوقف التوليد — نبقي ما وصل منه
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last && last.role === "assistant" && last.content === "") {
            return prev.slice(0, -1);
          }
          return prev;
        });
      } else {
        setError({
          type: "other",
          message:
            err instanceof Error ? err.message : "حدث خطأ غير متوقع أثناء الاتصال",
        });
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last && last.role === "assistant" && last.content === "") {
            return prev.slice(0, -1);
          }
          return prev;
        });
      }
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  }

  function stopStreaming() {
    abortRef.current?.abort();
  }

  function clearChat() {
    abortRef.current?.abort();
    setMessages([]);
    setError(null);
    setInput("");
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void send();
    }
  }

  const lastMessage = messages[messages.length - 1];
  const showThinking =
    isStreaming && lastMessage?.role === "assistant" && lastMessage.content === "";

  return (
    <div className="space-y-4">
      {/* ===== شريط الأدوات ===== */}
      <div className="card p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-end">
            <label className="flex-1">
              <span className="mb-1.5 block text-xs font-medium text-slate-400">
                النموذج {models.length > 0 && `(${models.length} نموذجاً مجانياً)`}
              </span>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                disabled={isStreaming || models.length === 0}
                className="w-full rounded-xl border border-white/10 bg-[#0d1528] px-3.5 py-2.5 text-sm text-slate-100 outline-none transition focus:border-indigo-400/50 disabled:opacity-60"
              >
                {models.length === 0 && (
                  <option value="">جارٍ تحميل النماذج…</option>
                )}
                {models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={clearChat}
              disabled={messages.length === 0 && !isStreaming}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-rose-400/40 hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Eraser size={16} />
              محادثة جديدة
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400">شخصية المساعد:</span>
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetId(p.id)}
              disabled={isStreaming}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition disabled:opacity-50 ${
                presetId === p.id
                  ? "border-indigo-400/50 bg-indigo-500/25 text-indigo-100"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200"
              }`}
            >
              {p.emoji} {p.label}
            </button>
          ))}
        </div>

        {(modelsError || modelsSource === "fallback") && (
          <p className="mt-3 text-xs leading-6 text-amber-300/90">
            {modelsError
              ? "تعذر تحميل قائمة النماذج من الخادم."
              : "تعذر الوصول إلى OpenRouter الآن — نعرض قائمة نماذج احتياطية وقد لا تعمل جميعها."}
          </p>
        )}
      </div>

      {/* ===== منطقة المحادثة ===== */}
      <div className="card flex min-h-[440px] flex-col overflow-hidden">
        <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6" style={{ maxHeight: "58vh" }}>
          {messages.length === 0 ? (
            <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
              <span className="grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white shadow-xl shadow-indigo-600/30">
                <Sparkles size={28} />
              </span>
              <h2 className="mt-5 text-xl font-extrabold">
                ابدأ محادثتك الأولى
              </h2>
              <p className="mt-2 max-w-md text-sm leading-7 text-slate-400">
                اختر نموذجاً وشخصية، ثم اكتب سؤالك — أو اختر أحد الاقتراحات
                الجاهزة أدناه.
              </p>

              <div className="mt-7 grid w-full max-w-xl gap-2.5 sm:grid-cols-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => void send(s)}
                    disabled={!model || isStreaming}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-start text-xs leading-6 text-slate-300 transition hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-indigo-100 disabled:opacity-50"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((m, i) => {
                const isUser = m.role === "user";
                const isLastAssistant =
                  !isUser && i === messages.length - 1;
                const isPlaceholder =
                  isLastAssistant && m.content === "" && !isStreaming;

                if (isPlaceholder) return null;

                return (
                  <div key={i} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white ${
                        isUser
                          ? "bg-gradient-to-br from-indigo-500 to-violet-500"
                          : "bg-gradient-to-br from-cyan-500 to-sky-600"
                      }`}
                    >
                      {isUser ? <User size={17} /> : <Bot size={18} />}
                    </span>

                    <div
                      className={`min-w-0 max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-8 ${
                        isUser
                          ? "rounded-ss-sm bg-indigo-500/20 text-indigo-50"
                          : "rounded-ss-sm border border-white/10 bg-white/[0.04] text-slate-100"
                      }`}
                    >
                      <span className="mb-1 block text-[11px] font-bold text-slate-400">
                        {isUser ? "أنت" : "المساعد"}
                      </span>
                      <div className="whitespace-pre-wrap break-words">
                        {m.content}
                        {isLastAssistant && isStreaming && m.content !== "" && (
                          <span className="animate-blink ms-0.5 inline-block h-4 w-[3px] translate-y-0.5 rounded bg-cyan-300" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {showThinking && (
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 text-white">
                    <Bot size={18} />
                  </span>
                  <div className="rounded-2xl rounded-ss-sm border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-300">
                    <span className="inline-flex items-center gap-2">
                      <Loader2 size={15} className="animate-spin text-cyan-300" />
                      يفكّر…
                    </span>
                  </div>
                </div>
              )}
            </>
          )}
          <div ref={bottomRef} />
        </div>

        {/* ===== الأخطاء ===== */}
        {error?.type === "missing_key" && (
          <div className="mx-4 mb-4 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 sm:mx-6">
            <div className="flex items-start gap-3">
              <KeyRound size={19} className="mt-1 shrink-0 text-amber-300" />
              <div className="text-sm leading-8 text-amber-50/95">
                <p className="font-bold">تحتاج إلى مفتاح OpenRouter لتشغيل المختبر</p>
                <ol className="mt-1 list-inside list-decimal space-y-1 text-[13px] text-amber-100/85">
                  <li>
                    أنشئ مفتاحاً مجانياً من{" "}
                    <a
                      href="https://openrouter.ai/keys"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-amber-200 underline underline-offset-4 hover:text-white"
                    >
                      openrouter.ai/keys
                      <ExternalLink size={12} />
                    </a>
                  </li>
                  <li>
                    أضف في ملف{" "}
                    <code dir="ltr" className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs text-cyan-300">
                      .env.local
                    </code>{" "}
                    السطر:{" "}
                    <code dir="ltr" className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs text-cyan-300">
                      OPENROUTER_API_KEY=sk-or-...
                    </code>
                  </li>
                  <li>أعد تشغيل الخادم: أوقف npm run dev ثم شغّله من جديد.</li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {error?.type === "other" && (
          <div className="mx-4 mb-4 flex items-start gap-3 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm leading-7 text-rose-100 sm:mx-6">
            <AlertTriangle size={18} className="mt-1 shrink-0 text-rose-300" />
            <div>
              <p className="font-bold">تعذر إكمال الطلب</p>
              <p className="mt-0.5 break-words text-[13px] text-rose-100/85">
                {error.message}
              </p>
              <p className="mt-1 text-xs text-rose-200/70">
                جرّب نموذجاً آخر من القائمة، أو أعد المحاولة بعد قليل (بعض
                النماذج المجانية لها حدود استخدام يومية).
              </p>
            </div>
          </div>
        )}

        {/* ===== الإدخال ===== */}
        <div className="border-t border-white/10 bg-black/20 p-4 sm:p-5">
          <div className="flex items-end gap-3">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              placeholder={
                model
                  ? "اكتب رسالتك هنا… (Enter للإرسال، Shift+Enter لسطر جديد)"
                  : "جارٍ تجهيز النماذج…"
              }
              disabled={!model}
              className="max-h-40 min-h-[48px] flex-1 resize-y rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-7 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-indigo-400/50 focus:bg-white/[0.06] disabled:opacity-50"
            />

            {isStreaming ? (
              <button
                type="button"
                onClick={stopStreaming}
                className="inline-flex h-[48px] shrink-0 items-center gap-2 rounded-xl border border-rose-400/40 bg-rose-500/15 px-5 text-sm font-bold text-rose-200 transition hover:bg-rose-500/25"
              >
                <Square size={14} fill="currentColor" />
                إيقاف
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void send()}
                disabled={!input.trim() || !model || isStreaming}
                className="inline-flex h-[48px] shrink-0 items-center gap-2 rounded-xl bg-gradient-to-l from-indigo-500 to-violet-500 px-5 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
              >
                <Send size={16} className="-scale-x-100" />
                إرسال
              </button>
            )}
          </div>

          <p className="mt-3 text-[11px] leading-6 text-slate-500">
            الردود تُولَّد بواسطة نماذج خارجية وقد تحتوي أخطاء — تحقق من
            المعلومات المهمة. المفتاح يبقى على الخادم ولا يصل إلى متصفحك.
          </p>
        </div>
      </div>
    </div>
  );
}
