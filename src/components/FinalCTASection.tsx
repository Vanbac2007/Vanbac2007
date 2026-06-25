import { Sparkles, Play, ArrowRight } from 'lucide-react';
import { Language } from '../types';

interface FinalCTASectionProps {
  lang: Language;
  onScrollToDemo: () => void;
  onOpenSamples?: () => void;
}

export default function FinalCTASection({ lang, onScrollToDemo, onOpenSamples }: FinalCTASectionProps) {
  const content = {
    vi: {
      title: 'Giúp trẻ học tốt hơn mỗi ngày với video AI',
      subtitle: 'Biến những chủ đề giáo dục phức tạp thành thế giới hoạt hình sinh động, kích thích trí sáng tạo của bé chỉ trong 3 phút.',
      btnDemo: 'Xem video mẫu',
      btnTry: 'Dùng thử miễn phí ngay',
      badge: '9️⃣ Trải nghiệm tức thì',
    },
    en: {
      title: 'Empower kids to learn better every day with AI videos',
      subtitle: 'Transform dry, complex educational curricula into stunning, animated stories that sparks childhood curiosity in under 3 minutes.',
      btnDemo: 'Watch video demos',
      btnTry: 'Try it free now',
      badge: '9️⃣ Interactive Tryout',
    },
  };

  const current = content[lang];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-bento-navy to-blue-900 text-white rounded-3xl relative overflow-hidden text-center p-6 sm:p-12 shadow-xl" id="final-cta">
      {/* Visual glowing bubbles backgrounds */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-bento-teal/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      
      {/* Cute Grid Lines for tech feel */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

      <div className="max-w-3xl mx-auto space-y-6 sm:space-y-8 relative z-10">
        {/* Floating badge */}
        <span className="bg-bento-teal/20 text-bento-teal text-[11px] uppercase font-black tracking-widest py-1.5 px-4 rounded-full inline-flex items-center gap-1.5 border border-bento-teal/30 mx-auto">
          <Sparkles className="w-3.5 h-3.5 fill-bento-teal text-bento-teal" />
          {current.badge}
        </span>

        {/* Big Title */}
        <h2 className="font-display text-2xl sm:text-5xl font-black text-white leading-tight tracking-tight">
          {current.title}
        </h2>

        {/* Subtitle */}
        <p className="text-sm sm:text-lg text-blue-100 font-sans leading-relaxed max-w-2xl mx-auto">
          {current.subtitle}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          {/* Try Free Button */}
          <button
            onClick={onScrollToDemo}
            className="w-full sm:w-auto px-8 py-4 bg-bento-teal hover:bg-[#3dbbb0] text-bento-navy font-display font-black text-base rounded-2xl shadow-lg shadow-bento-teal/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer group"
          >
            <span>{current.btnTry}</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>

          {/* Watch Demo Button */}
          {onOpenSamples && (
            <button
              onClick={onOpenSamples}
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-display font-bold text-base rounded-2xl transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white text-white pl-0.5" />
              <span>{current.btnDemo}</span>
            </button>
          )}
        </div>

        {/* Small Trust Seal */}
        <div className="pt-4 flex items-center justify-center gap-4 text-xs text-blue-200/70">
          <span>🔒 100% COPPA Complaint</span>
          <span>🛡️ Safe Search Filter</span>
          <span>✨ No Card Required</span>
        </div>
      </div>
    </section>
  );
}
