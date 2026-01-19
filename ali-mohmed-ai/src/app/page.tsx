import { AssistantPanel } from "@/components/assistant-panel";
import { FeatureGrid } from "@/components/feature-grid";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { ImageEditor } from "@/components/image-editor";
import { Navbar } from "@/components/navbar";
import { UpdatesTicker } from "@/components/updates-ticker";
import { VideoEditor } from "@/components/video-editor";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeatureGrid />
        <ImageEditor />
        <VideoEditor />
        <AssistantPanel />
        <UpdatesTicker />
        <section className="mx-auto w-full max-w-6xl px-6 pb-24" id="cta">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/20 via-slate-900/80 to-slate-950/90 p-10 text-right shadow-[0_0_40px_rgba(14,165,233,0.35)]">
            <span className="text-sm font-semibold text-cyan-200">جاهز للإبداع؟</span>
            <h2 className="mt-4 text-3xl font-bold text-white">
              انطلق مع Ali Mohmed AI الآن واحصل على مساحة تحرير مجانية بالكامل
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-200">
              جميع الأدوات تعمل مباشرة من المتصفح دون تثبيت، مع تشغيل مؤتمت لتحديثات الفلاتر والنماذج اللغوية لضمان أن
              يكون فريقك دائماً في الطليعة.
            </p>
            <a
              href="#assistant"
              className="mt-6 inline-flex items-center justify-center rounded-full border border-cyan-400/60 bg-cyan-500/20 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-500/30"
            >
              ابدأ جلسة تحرير جديدة
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
