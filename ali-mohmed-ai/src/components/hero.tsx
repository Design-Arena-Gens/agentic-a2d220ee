import Link from "next/link";

export function Hero() {
  return (
    <section className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-24" id="top">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[35%] top-0 h-72 w-72 translate-y-[-40%] rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute right-0 top-1/2 h-80 w-80 translate-y-[-50%] rounded-full bg-sky-500/10 blur-3xl" />
      </div>
      <div className="flex flex-col gap-6 text-right">
        <span className="inline-flex items-center justify-end gap-2 self-end rounded-full border border-cyan-400/50 bg-cyan-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200">
          ثورة التحرير بالذكاء الاصطناعي
        </span>
        <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
          <span className="text-cyan-200">Ali Mohmed AI</span> منصة متكاملة
          <br className="hidden sm:block" /> لتحرير الصور والفيديوهات بأسلوب محادثة يشبه ChatGPT
        </h1>
        <p className="max-w-2xl self-end text-lg leading-8 text-slate-200">
          استمتع بتجربة تفاعلية سلسة تجمع بين قوة أدوات التحرير المتقدمة والتوجيه الذكي الفوري. شغّل محادثة
          فورية، اسحب ملفاتك، واحصل على تحسينات جاهزة خلال ثوانٍ.
        </p>
        <div className="flex flex-wrap items-center justify-end gap-4">
          <Link
            href="#assistant"
            className="rounded-full border border-cyan-300/70 bg-cyan-500/20 px-6 py-3 text-sm font-semibold text-cyan-100 shadow-[0_0_30px_rgba(56,189,248,0.5)] transition hover:bg-cyan-500/30"
          >
            ابدأ مع المساعد الذكي
          </Link>
          <Link
            href="#features"
            className="rounded-full border border-white/10 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/60 hover:text-cyan-100"
          >
            استكشف الخصائص
          </Link>
        </div>
      </div>
      <div className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:grid-cols-3">
        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold text-cyan-300">تخصيصات فورية</span>
          <p className="text-sm text-slate-200">
            قم بدمج مجموعة من الفلاتر الذكية، إعادة تكوين الألوان، وإزالة الضوضاء بخطوة واحدة.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold text-cyan-300">مساحة عمل موحدة</span>
          <p className="text-sm text-slate-200">
            واجهة واحدة لتحسين الصور والفيديوهات مع سجل زمني قابل للتصدير وحفظ تلقائي.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold text-cyan-300">تكامل تحديثات مباشر</span>
          <p className="text-sm text-slate-200">
            احصل على آخر التحديثات والتأثيرات فور إطلاقها عبر موجز ذكي مدمج داخل المنصة.
          </p>
        </div>
      </div>
    </section>
  );
}
