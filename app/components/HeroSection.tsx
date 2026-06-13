import { tools } from "@/lib/tools";

export default function HeroSection() {
  const uniqueGames = new Set(tools.map((t) => t.game)).size;

  return (
    <section className="relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d0621] via-[#0a0a1a] to-[#060610]" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(#7c3aed 1px, transparent 1px), linear-gradient(to right, #7c3aed 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow orbs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-700 rounded-full blur-[120px] opacity-20 pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-cyan-600 rounded-full blur-[120px] opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-medium">
          <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Miễn phí · Cập nhật thường xuyên
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight tracking-tight">
          <span className="text-white">Game</span>{" "}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            Tools Hub
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          Tổng hợp công cụ hỗ trợ game chất lượng cao.
          Download nhanh, an toàn, không cần đăng ký.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8">
          <Stat value={tools.length} label="Tools" />
          <Stat value={uniqueGames} label="Games" />
          <Stat value="100%" label="Miễn phí" />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: number | string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-3xl font-bold text-white">{value}</span>
      <span className="text-sm text-slate-500 mt-1">{label}</span>
    </div>
  );
}
