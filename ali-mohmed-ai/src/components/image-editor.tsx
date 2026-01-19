"use client";

import { useEffect, useRef, useState } from "react";

type LogEntry = {
  id: string;
  label: string;
  timestamp: string;
  details: string;
};

type FilterPreset = {
  id: string;
  label: string;
  filter: string;
  summary: string;
};

const presets: FilterPreset[] = [
  {
    id: "clarity",
    label: "تعزيز الدقة",
    filter: "contrast(1.25) saturate(1.12) brightness(1.08)",
    summary: "رفع التباين وتشبع الألوان مع تعزيز الإضاءة بنسبة 8%.",
  },
  {
    id: "portrait",
    label: "بشرة ناعمة",
    filter: "contrast(1.1) saturate(1.05) blur(1px)",
    summary: "تنقية البشرة مع احتفاظ بالحدة العامة وتنعيم خفيف.",
  },
  {
    id: "noir",
    label: "سينمائي",
    filter: "grayscale(0.8) contrast(1.35) brightness(0.9)",
    summary: "تحويل شبه أحادي مع تباين عالٍ لإحساس سينمائي.",
  },
  {
    id: "vibrant",
    label: "ألوان حيوية",
    filter: "saturate(1.45) contrast(1.2) brightness(1.05)",
    summary: "لوحة ألوان نابضة وتفاصيل قوية للمشاهد الخارجية.",
  },
];

const formatter = new Intl.DateTimeFormat("ar-EG", {
  hour: "2-digit",
  minute: "2-digit",
});

export function ImageEditor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterPreset>(presets[0]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [resolution, setResolution] = useState<string>("-");

  useEffect(() => {
    if (!image || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const maxWidth = 640;
    const scale = Math.min(maxWidth / image.width, 1);
    const width = Math.floor(image.width * scale);
    const height = Math.floor(image.height * scale);

    canvas.width = width;
    canvas.height = height;
    ctx.filter = activeFilter.filter;
    ctx.drawImage(image, 0, 0, width, height);
  }, [image, activeFilter]);

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const maxWidth = 640;
      const scale = Math.min(maxWidth / img.width, 1);
      const width = Math.floor(img.width * scale);
      const height = Math.floor(img.height * scale);

      setImage(img);
      setResolution(`${width} × ${height}`);
      setLogs((prev) => [
        {
          id: crypto.randomUUID(),
          label: "استيراد صورة",
          timestamp: formatter.format(new Date()),
          details: `تم استيراد ${file.name} بدقة ${img.width}×${img.height}`,
        },
        ...prev,
      ]);
      URL.revokeObjectURL(objectUrl);
    };
    img.src = objectUrl;
  };

  const handleFilter = (preset: FilterPreset) => {
    setActiveFilter(preset);
    setLogs((prev) => [
      {
        id: crypto.randomUUID(),
        label: `تطبيق فلتر: ${preset.label}`,
        timestamp: formatter.format(new Date()),
        details: preset.summary,
      },
      ...prev,
    ]);
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.href = canvasRef.current.toDataURL("image/png");
    link.download = "ali-mohmed-ai-image.png";
    link.click();
    setLogs((prev) => [
      {
        id: crypto.randomUUID(),
        label: "تصدير",
        timestamp: formatter.format(new Date()),
        details: "تم تنزيل الصورة بالتحسينات المطبقة بنجاح.",
      },
      ...prev,
    ]);
  };

  return (
    <section id="image" className="mx-auto w-full max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-4 text-right">
        <span className="text-sm font-semibold text-cyan-300">محرر الصور المدعوم بالذكاء الاصطناعي</span>
        <h2 className="text-3xl font-bold text-white">ارفع صورك واحصل على نتائج دقيقة فوراً</h2>
        <p className="max-w-2xl self-end text-sm text-slate-200">
          استخدم مجموعات الفلاتر الذكية، راقب السجل الزمني، وقم بتنزيل نسخة محسّنة جاهزة للنشر على الشبكات الاجتماعية
          أو منصات الإنتاج الإعلامي.
        </p>
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex cursor-pointer items-center gap-3 rounded-full border border-dashed border-cyan-400/50 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-100 transition hover:bg-cyan-500/20">
              <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
              <span>اختر صورة</span>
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
              <span className="rounded-full border border-white/10 px-3 py-1">الدقة الحالية: {resolution}</span>
              <button
                type="button"
                onClick={handleDownload}
                className="rounded-full border border-cyan-400/60 bg-cyan-500/20 px-3 py-1 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-500/30"
              >
                تنزيل النتيجة
              </button>
            </div>
          </div>
          <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70">
            {image ? (
              <canvas ref={canvasRef} className="max-h-[480px] w-full max-w-full" />
            ) : (
              <div className="flex flex-col items-center gap-4 text-center text-sm text-slate-300">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" className="h-12 w-12 text-cyan-300">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m2.25 18 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159M15 15l1.357-1.357a2.25 2.25 0 0 1 3.182 0L21.75 16.5M9.75 7.5h.008v.008H9.75V7.5Z"
                  />
                </svg>
                <p>قم بإسقاط صورة أو اخترها لتحريرها باستخدام تقنية Ali Mohmed AI.</p>
              </div>
            )}
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {presets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleFilter(preset)}
                className={`flex flex-col items-end gap-2 rounded-2xl border p-4 text-right transition ${
                  activeFilter.id === preset.id
                    ? "border-cyan-400/70 bg-cyan-500/10 text-cyan-100 shadow-[0_0_22px_rgba(56,189,248,0.4)]"
                    : "border-white/10 bg-white/5 text-slate-200 hover:border-cyan-300/50 hover:text-cyan-100"
                }`}
              >
                <span className="text-sm font-semibold">{preset.label}</span>
                <p className="text-xs leading-6 text-slate-300">{preset.summary}</p>
              </button>
            ))}
          </div>
        </div>
        <aside className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-lg font-semibold text-white">السجل الزمني للذكاء الاصطناعي</h3>
          <p className="text-xs text-slate-300">
            كل خطوة يتم تسجيلها تلقائياً مع وصف موجز للإجراء والتأثير حتى تتمكن من مراجعتها أو مشاركتها مع فريقك.
          </p>
          <div className="flex flex-col gap-3 overflow-y-auto rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-200">
            {logs.length === 0 ? (
              <span className="text-xs text-slate-400">ابدأ برفع صورة لمشاهدة سجل الأوامر الذكية.</span>
            ) : (
              logs.map((entry) => (
                <div key={entry.id} className="rounded-xl border border-white/5 bg-white/5 p-3">
                  <div className="flex items-center justify-between text-[0.75rem] text-cyan-200">
                    <span>{entry.label}</span>
                    <time>{entry.timestamp}</time>
                  </div>
                  <p className="mt-2 text-xs text-slate-200">{entry.details}</p>
                </div>
              ))
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
