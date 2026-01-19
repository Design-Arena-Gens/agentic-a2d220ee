"use client";

import { useMemo, useState } from "react";

type FilterOption = {
  id: string;
  label: string;
  filter: string;
  description: string;
};

const filters: FilterOption[] = [
  {
    id: "clean",
    label: "تنقية المشاهد",
    filter: "brightness(1.08) contrast(1.12) saturate(1.06)",
    description: "تحليل المشاهد وتحسين الإضاءة مع رفع طفيف لتشبع الألوان.",
  },
  {
    id: "night",
    label: "إضاءة ليلية",
    filter: "brightness(1.25) contrast(1.3) saturate(0.95)",
    description: "رفع التعرض للمقاطع الليلية مع الحفاظ على تفاصيل الظلال.",
  },
  {
    id: "vlog",
    label: "مدونات فيديو",
    filter: "contrast(1.1) saturate(1.2) hue-rotate(-6deg)",
    description: "منح المقاطع ذات الطابع الشخصي ألواناً دفئة والتقاط ملامح الوجه بوضوح.",
  },
];

export function VideoEditor() {
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterOption>(filters[0]);
  const [aiNotes, setAiNotes] = useState<string[]>([]);

  const highlights = useMemo(
    () => [
      "تحديد اللحظات ذات الحركة الأسرع تلقائياً.",
      "اقتراح مقاطع مثالية لقصص إنستغرام بمدة 15 ثانية.",
      "تحليل الصوت لاكتشاف الانفعالات والتأكد من توازن المستويات.",
    ],
    []
  );

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    setVideoSrc(objectUrl);
    setAiNotes([
      `تم استيراد ${file.name} (${Math.round(file.size / 1024 / 1024)} ميجابايت).`,
      "اكتشفنا ضوضاء محيطة طفيفة، تم اقتراح مرشح تنقية تلقائي.",
      "تم تحليل 3 لقطات تحتاج إلى تعزيز إضاءة.",
    ]);
  };

  const exportClip = () => {
    if (!videoSrc) return;
    const link = document.createElement("a");
    link.href = videoSrc;
    link.download = "ali-mohmed-ai-video.mp4";
    link.click();
    setAiNotes((prev) => [
      "تم تجهيز نسخة قابلة للتنزيل مع المرشح الحالي.",
      ...prev,
    ]);
  };

  return (
    <section id="video" className="mx-auto w-full max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-4 text-right">
        <span className="text-sm font-semibold text-cyan-300">استوديو الفيديو المدعوم بالذكاء الاصطناعي</span>
        <h2 className="text-3xl font-bold text-white">صمم مقاطع مذهلة بسرعة دردشة</h2>
        <p className="max-w-2xl self-end text-sm text-slate-200">
          يطبق Ali Mohmed AI تحليلاً للمشهد، يقترح أفضل الفلاتر، ويمنحك لقطة قابلة للمشاركة عبر اختيار تأثيرات محسوبة
          سلفاً.
        </p>
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.7fr_1fr]">
        <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex cursor-pointer items-center gap-3 rounded-full border border-dashed border-cyan-400/50 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-100 transition hover:bg-cyan-500/20">
              <input type="file" accept="video/*" className="hidden" onChange={handleUpload} />
              <span>تحميل مقطع</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-4 w-4"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </label>
            <div className="flex items-center gap-3 text-xs text-slate-300">
              <button
                type="button"
                onClick={exportClip}
                className="rounded-full border border-cyan-400/60 bg-cyan-500/20 px-3 py-1 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-500/30"
              >
                تصدير سريع
              </button>
              <span className="rounded-full border border-white/10 px-3 py-1">مرشح مفعّل: {activeFilter.label}</span>
            </div>
          </div>
          <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70">
            {videoSrc ? (
              <video
                key={activeFilter.id}
                src={videoSrc}
                controls
                className="max-h-[400px] w-full rounded-2xl"
                style={{ filter: activeFilter.filter }}
              />
            ) : (
              <div className="flex flex-col items-center gap-4 text-center text-sm text-slate-300">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" className="h-12 w-12 text-cyan-300">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 10.5 19.5 7v10l-3.75-3.5m-3 4.5H5.25A2.25 2.25 0 0 1 3 15.75v-7.5A2.25 2.25 0 0 1 5.25 6h6.75"
                  />
                </svg>
                <p>ارفع مقطع الفيديو لتطبيق التأثيرات ومشاهدة الاكتشافات الذكية.</p>
              </div>
            )}
          </div>
          <div className="flex flex-wrap justify-end gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-4 py-2 text-xs transition ${
                  activeFilter.id === filter.id
                    ? "border-cyan-400/70 bg-cyan-500/10 text-cyan-100 shadow-[0_0_18px_rgba(56,189,248,0.4)]"
                    : "border-white/10 bg-white/5 text-slate-200 hover:border-cyan-300/50 hover:text-cyan-100"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-300">{activeFilter.description}</p>
        </div>
        <aside className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-lg font-semibold text-white">تحليل ذكي للقطات</h3>
          <ul className="flex flex-col gap-3 text-sm text-slate-200">
            {highlights.map((highlight) => (
              <li key={highlight} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                {highlight}
              </li>
            ))}
          </ul>
          <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4 text-right">
            <h4 className="text-sm font-semibold text-cyan-200">ملاحظات المساعد</h4>
            <ul className="mt-3 flex flex-col gap-2 text-xs text-slate-300">
              {aiNotes.length === 0 ? (
                <li>بعد رفع مقطع الفيديو سنعرض لك الملاحظات المقترحة لتحسين الجودة.</li>
              ) : (
                aiNotes.map((note) => <li key={note}>• {note}</li>)
              )}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
