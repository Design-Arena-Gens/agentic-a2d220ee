import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 text-right text-sm text-slate-300 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <span className="text-lg font-semibold text-white">Ali Mohmed AI</span>
          <p className="text-xs text-slate-400">
            منصة مجانية للتعديل على الصور والفيديوهات باستخدام الذكاء الاصطناعي مع تجربة تشبه تطبيقات الدردشة الحديثة.
          </p>
        </div>
        <div className="flex flex-wrap justify-end gap-4 text-xs">
          <Link href="#features" className="transition hover:text-cyan-200">
            الميزات
          </Link>
          <Link href="#assistant" className="transition hover:text-cyan-200">
            المساعد الذكي
          </Link>
          <Link href="#updates" className="transition hover:text-cyan-200">
            سجل التحديثات
          </Link>
        </div>
        <p className="text-xs text-slate-500">© {new Date().getFullYear()} جميع الحقوق محفوظة لـ Ali Mohmed AI</p>
      </div>
    </footer>
  );
}
