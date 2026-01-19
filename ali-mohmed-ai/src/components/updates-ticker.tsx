const updates = [
  {
    title: "وضع اللقطة الذكية",
    description: "تعرّف تلقائي على المشاهد المليئة بالحركة واقتراح سرعات تشغيل متعددة.",
  },
  {
    title: "تحويل النص إلى إضاءة",
    description: "اكتب وصفاً للإضاءة وسيتم ضبط الإعدادات على الفيديو مباشرة.",
  },
  {
    title: "مراقبة الجودة",
    description: "لوحة جودة جديدة تعرض نسب الضوضاء، الحدة، وتوازن الأبيض.",
  },
  {
    title: "دعم النقاط السحابية",
    description: "تجريبياً: معالجة عمق الصور ثلاثية الأبعاد مباشرة في المتصفح.",
  },
];

export function UpdatesTicker() {
  return (
    <section id="updates" className="mx-auto w-full max-w-6xl px-6 py-20">
      <div className="rounded-3xl border border-cyan-400/40 bg-cyan-500/10 p-8 text-right shadow-[0_0_35px_rgba(56,189,248,0.25)]">
        <div className="flex flex-col gap-4">
          <div>
            <span className="text-sm font-semibold text-cyan-100">سجل التحديثات المتطورة</span>
            <h2 className="text-3xl font-bold text-white">إطلاقات أسبوعية للحفاظ على تفوقك</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {updates.map((update) => (
              <article
                key={update.title}
                className="rounded-2xl border border-white/10 bg-slate-950/50 p-5 transition hover:border-white/20"
              >
                <h3 className="text-lg font-semibold text-cyan-100">{update.title}</h3>
                <p className="mt-2 text-sm text-slate-200">{update.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
