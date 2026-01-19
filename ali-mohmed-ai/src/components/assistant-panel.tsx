"use client";

import { FormEvent, useMemo, useState } from "react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const quickPrompts = [
  "ضاعف وضوح الفيديو مع الحفاظ على الألوان الطبيعية",
  "إزالة الخلفية وتحويل الصورة إلى تنسيق شفاف",
  "اقترح تعديلات سينمائية لمشهد غروب",
];

const responses = [
  {
    pattern: /(?:وضح|وضوح|clarity)/i,
    reply:
      "قمت بتنشيط نموذج تعزيز الحدة. سيتم تحليل الحواف الدقيقة وتطبيق طبقة Clarity بنسبة 30% مع تقليل الضوضاء الناعمة.",
  },
  {
    pattern: /(?:خلفية|background|شفاف)/i,
    reply:
      "تم تجهيز أداة إزالة الخلفية. سنحدد العناصر الأساسية بدقة 4K ونولد قناة ألفا نظيفة جاهزة للتصدير بصيغة PNG.",
  },
  {
    pattern: /(?:فيديو|video|لقطة)/i,
    reply:
      "سأقوم بتقسيم الفيديو إلى مشاهد باستخدام تحليل الحركة، ثم أطبق مرشح Cinematic Glow مع ضبط الإضاءة التكيفية.",
  },
];

function craftResponse(prompt: string): string {
  const match = responses.find((entry) => entry.pattern.test(prompt));
  if (match) return match.reply;

  const dynamic = [
    "تم إنشاء خطة تحرير مخصصة بناءً على أسلوبك المفضل. يمكنك مراجعة الخطوات أو تنفيذها دفعة واحدة.",
    "اقترح الذكاء الاصطناعي تعديل التباين، ضبط النغمة، وإضافة انتقالات سلسة بين اللقطات الحرجة.",
    "تم تشغيل نمط تحسين تلقائي مع مقارنة ذكية بين الإصدارات السابقة لتأكيد النتائج المثلى.",
  ];
  return dynamic[Math.floor(Math.random() * dynamic.length)];
}

export function AssistantPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: crypto.randomUUID(),
      role: "assistant",
      content:
        "مرحباً! أنا المساعد الذكي لمنصة Ali Mohmed AI. ارفع صورة أو فيديو وأخبرني بما تريد، وسأقترح عليك أفضل الخطوات.",
    },
  ]);
  const [pending, setPending] = useState(false);
  const [value, setValue] = useState("");

  const reversed = useMemo(() => [...messages].reverse(), [messages]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!value.trim()) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: value.trim(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setValue("");
    setPending(true);

    const reply = craftResponse(userMessage.content);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: reply,
        },
      ]);
      setPending(false);
    }, 600 + Math.random() * 600);
  };

  const handleQuickPrompt = (prompt: string) => {
    setValue(prompt);
  };

  return (
    <section id="assistant" className="mx-auto w-full max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-4 text-right">
        <span className="text-sm font-semibold text-cyan-300">مساعد شبيه بـ ChatGPT</span>
        <h2 className="text-3xl font-bold text-white">تواصل بلغة بسيطة وسيهتم الذكاء الاصطناعي بالباقي</h2>
        <p className="max-w-2xl self-end text-sm text-slate-200">
          تركّز الواجهة الحوارية على الوضوح وسرعة التنفيذ. أرسل أوامر قصيرة أو طويلة، استخدم اللغة العربية أو الإنجليزية،
          وستحصل على خطة تحرير قابلة للتنفيذ الفوري.
        </p>
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5">
          <div className="flex items-center justify-between border-b border-white/5 bg-white/10 px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-300" />
              </span>
              <span className="text-xs text-slate-200">المساعد متصل الآن</span>
            </div>
            <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-slate-300">
              تحديثات تلقائية كل 12 ساعة
            </span>
          </div>
          <div className="flex h-[480px] flex-col-reverse overflow-y-auto px-6 py-6" dir="rtl">
            <div className="flex flex-col gap-4">
              {reversed.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl border px-4 py-3 text-sm leading-6 ${
                      message.role === "user"
                        ? "border-cyan-400/60 bg-cyan-500/10 text-cyan-100"
                        : "border-white/10 bg-white/10 text-slate-100"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
              {pending ? (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-xs text-slate-200">
                    <span className="flex h-2 w-8 justify-between">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-200" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-200 [animation-delay:.15s]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-200 [animation-delay:.3s]" />
                    </span>
                    <span>جارٍ توليد الإجابة...</span>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 border-t border-white/5 bg-slate-950/60 px-6 py-4">
            <div className="flex flex-wrap gap-3">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleQuickPrompt(prompt)}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300 transition hover:border-cyan-400/60 hover:text-cyan-100"
                >
                  {prompt}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <textarea
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="اكتب طلبك بالتفصيل هنا..."
                className="flex-1 resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
                rows={2}
              />
              <button
                type="submit"
                className="h-12 w-12 rounded-2xl border border-cyan-400/60 bg-cyan-500/20 text-white transition hover:bg-cyan-500/30"
                aria-label="إرسال"
                disabled={pending}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="m-auto h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-7.5-15-7.5v6l10.5 1.5L4.5 13.5v6Z" />
                </svg>
              </button>
            </div>
          </form>
        </div>
        <aside className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-right">
          <h3 className="text-lg font-semibold text-white">لوحة التحديثات الفورية</h3>
          <ul className="flex flex-col gap-3 text-sm text-slate-200">
            <li className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <strong className="text-cyan-200">جديد:</strong> دعم تحويل الصور إلى قصص تفاعلية بخطوة واحدة.
            </li>
            <li className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <strong className="text-cyan-200">تحسين:</strong> تحسين تسريع معالجة الفيديو عبر WebGPU لنتائج أسرع بنسبة 35٪.
            </li>
            <li className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <strong className="text-cyan-200">خبر:</strong> إطلاق وضع التعاون المباشر مع تعليقات في الزمن الحقيقي.
            </li>
          </ul>
          <div className="rounded-2xl border border-white/10 bg-cyan-500/10 p-4 text-xs text-cyan-100">
            يدمج المساعد نموذج فهم سياقي متطور يتعلم من جلساتك لحفظ أنماط التعديلات المفضلة لديك تلقائياً.
          </div>
        </aside>
      </div>
    </section>
  );
}
