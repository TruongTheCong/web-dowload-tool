import HeroSection from "@/app/components/HeroSection";
import ToolCard from "@/app/components/ToolCard";
import { tools } from "@/lib/tools";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />

      {/* Tools section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white">Tất cả Tools</h2>
            <p className="text-slate-500 text-sm mt-1">{tools.length} công cụ có sẵn</p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
            <span>Sort by:</span>
            <span className="px-3 py-1 rounded-full bg-purple-600/20 text-purple-400 border border-purple-500/30 cursor-default">
              Mới nhất
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/8 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600">
          <span>© 2026 Game Tools Hub</span>
          <span>Tools được lưu trữ an toàn trên Cloudflare R2</span>
        </div>
      </footer>
    </main>
  );
}
