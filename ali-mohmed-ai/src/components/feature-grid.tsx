const features = [
  {
    title: "تحسينات صورية بالذكاء الاصطناعي",
    description:
      "تطبيق تلقائي للتباين، تنعيم البشرة، واسترجاع التفاصيل الدقيقة مع الحفاظ على واقعية الصورة.",
    items: ["إعادة تلوين ذكي", "إزالة الخلفية", "ترميم الصور القديمة"],
  },
  {
    title: "تحرير فيديو متقدم",
    description:
      "فلترة المشاهد، اكتشاف أبرز اللقطات، وتوليد تترات تلقائية مدعومة بالتعرف الصوتي.",
    items: ["تلخيص المقاطع", "تحسين الإضاءة", "توازن الألوان"],
  },
  {
    title: "مساعد محادثة تفاعلي",
    description:
      "أطلق أوامر بلغتك واحصل على خطوات التحرير المقترحة، تعليمات مفصلة، وجلسات تهيئة مكتملة.",
    items: ["أوامر صوتية", "تدقيق إبداعي", "قوالب جاهزة"],
  },
  {
    title: "تكامل العمل الجماعي",
    description:
      "شارك المشاريع، تابع التحديثات في الزمن الحقيقي، واستخدم لوحات تعليقات تعمل مع فريقك.",
    items: ["دعوات فورية", "إصدارات متعددة", "تعليقات مباشرة"],
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="mx-auto w-full max-w-6xl px-6 py-20">
      <div className="mb-12 flex flex-col gap-3 text-right">
        <p className="text-sm font-semibold text-cyan-300">قدرات متكاملة</p>
        <h2 className="text-3xl font-bold text-white sm:text-4xl">مركز أدوات واحد لكل ما تحتاجه</h2>
        <p className="max-w-3xl self-end text-sm text-slate-200">
          قم ببناء سير عمل احترافي يجمع بين تحرير الوسائط، إدارة المشاريع، وتقارير التحليل البصري. كل خاصية مدعومة
          بالذكاء الاصطناعي لتوفير الوقت ودفع الإبداع لأبعد الحدود.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:border-cyan-400/50 hover:bg-cyan-500/10"
          >
            <div className="absolute right-[-30%] top-[-30%] h-48 w-48 rounded-full bg-cyan-400/20 blur-3xl transition group-hover:bg-cyan-400/30" />
            <div className="relative flex flex-col gap-4 text-right">
              <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
              <p className="text-sm leading-7 text-slate-200">{feature.description}</p>
              <ul className="flex flex-wrap justify-end gap-3 text-xs text-cyan-200">
                {feature.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-cyan-200/30 bg-cyan-500/10 px-3 py-1"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
