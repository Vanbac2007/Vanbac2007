import { Sparkles, Play, ShieldAlert, Heart, Star, Compass } from 'lucide-react';
import { Language } from '../types';

interface HeroProps {
  lang: Language;
  onScrollToDemo: () => void;
  onOpenSamples: () => void;
}

export default function Hero({ lang, onScrollToDemo, onOpenSamples }: HeroProps) {
  const content = {
    vi: {
      tag: '🤖 Kỷ Nguyên Giáo Dục Số Mới',
      title: 'AI tạo video giáo dục an toàn & sinh động cho trẻ em',
      subtitle: 'Học mà chơi – Video chuẩn giáo dục – Cá nhân hóa cho từng bé chỉ trong vài phút.',
      btnDemo: 'Dùng thử miễn phí',
      btnWatch: 'Xem video mẫu',
      trustItem1: 'An toàn 100% cho trẻ',
      trustItem2: 'Chuẩn sư phạm quốc tế',
      dashboardTitle: 'Giao diện sáng tạo video AI cho bé',
      generationProgress: 'Đang tạo bối cảnh 3D...',
      characterName: 'Thỏ Bông thông minh',
      voiceTrack: 'Giọng kể ấm áp (Miền Bắc)',
    },
    en: {
      tag: '🤖 Next-Gen Digital Education',
      title: 'AI creates safe & vivid educational videos for kids',
      subtitle: 'Learn while playing – Educational standard videos – Personalized for each child in minutes.',
      btnDemo: 'Try for Free',
      btnWatch: 'Watch Sample Videos',
      trustItem1: '100% Safe for Kids',
      trustItem2: 'International Pedagogical Standards',
      dashboardTitle: 'AI Video Creator Workspace',
      generationProgress: 'Generating 3D scene...',
      characterName: 'Smart Bunny',
      voiceTrack: 'Warm Storyteller Voice',
    },
  };

  const current = content[lang];

  return (
    <section className="relative overflow-hidden bg-white border border-blue-100 rounded-3xl p-6 sm:p-12 shadow-sm" id="hero-section">
      {/* Decorative Background Blobs */}
      <div className="absolute top-0 right-0 w-44 h-44 bg-[#E1F5FE] rounded-full -mr-16 -mt-16 opacity-50 pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-64 h-64 rounded-full bg-bento-teal/5 blur-2xl pointer-events-none" />

      <div className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            {/* Tag */}
            <span className="bg-yellow-100 text-yellow-800 text-[11px] uppercase font-black tracking-widest py-1.5 px-3.5 rounded-full w-fit mb-4 inline-flex items-center gap-1.5 mx-auto lg:mx-0">
              <Sparkles className="w-3.5 h-3.5 text-yellow-600 fill-yellow-600" />
              {current.tag}
            </span>

            {/* Title */}
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-bento-navy leading-[1.15]">
              {current.title.split('an toàn').map((part, i) => (
                <span key={i}>
                  {i > 0 && <span className="text-bento-teal">an toàn</span>}
                  {part}
                </span>
              ))}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-neutral-500 font-sans max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {current.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onScrollToDemo}
                className="w-full sm:w-auto px-8 py-4 bg-bento-navy hover:bg-bento-navy/90 text-white font-display text-lg font-bold rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-5 h-5 fill-white" />
                {current.btnDemo}
              </button>

              <button
                onClick={onOpenSamples}
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-neutral-50 text-bento-navy border-2 border-[#E2E8F0] font-display text-lg font-bold rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <div className="w-7 h-7 rounded-full bg-bento-teal/10 flex items-center justify-center text-bento-teal">
                  <Play className="w-4 h-4 fill-bento-teal pl-0.5 text-bento-teal" />
                </div>
                {current.btnWatch}
              </button>
            </div>

            {/* Trust Seals */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4 text-xs sm:text-sm font-semibold text-bento-navy/60">
              <div className="flex items-center gap-2 bg-bento-bg/50 border border-blue-50 rounded-full py-1.5 px-3.5 shadow-sm">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-600">✓</span>
                <span>{current.trustItem1}</span>
              </div>
              <div className="flex items-center gap-2 bg-bento-bg/50 border border-blue-50 rounded-full py-1.5 px-3.5 shadow-sm">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-sky-100 text-sky-600">★</span>
                <span>{current.trustItem2}</span>
              </div>
            </div>
          </div>

          {/* Right Visual Dashboard/Animation Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Floating Decorative badges */}
              <div className="absolute -top-4 -left-4 bg-white border border-blue-100 rounded-2xl p-3 shadow-sm flex items-center gap-2 z-20 transform -rotate-3">
                <div className="p-1.5 bg-yellow-100 text-yellow-600 rounded-lg">
                  <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                </div>
                <div>
                  <p className="text-xs font-bold text-bento-navy font-display">9.8/10</p>
                  <p className="text-[10px] text-neutral-400 font-sans">Phụ huynh tin dùng</p>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-2 bg-white border border-blue-100 rounded-2xl p-3 shadow-sm flex items-center gap-2.5 z-20 transform rotate-2">
                <div className="p-1.5 bg-rose-50 text-rose-500 rounded-lg">
                  <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
                </div>
                <div>
                  <p className="text-xs font-bold text-bento-navy font-display">+10,000</p>
                  <p className="text-[10px] text-neutral-400 font-sans">Học liệu sáng tạo</p>
                </div>
              </div>

              {/* Main App Workspace Card Simulation */}
              <div className="bg-white rounded-3xl border border-blue-100 shadow-sm p-4 overflow-hidden relative group">
                {/* Window header */}
                <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#4FD1C5]" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[11px] font-mono text-bento-navy/60 bg-bento-bg/50 px-2.5 py-0.5 rounded-full border border-blue-50 flex items-center gap-1">
                    <Compass className="w-3 h-3 text-bento-teal" />
                    {current.dashboardTitle}
                  </span>
                </div>

                {/* Dashboard Screen */}
                <div className="pt-4 space-y-3">
                  {/* Scene Preview Block */}
                  <div className="relative aspect-video rounded-2xl bg-gradient-to-tr from-emerald-50 to-sky-50 border border-emerald-100 overflow-hidden flex items-center justify-center p-4">
                    {/* Character Visual simulation */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative text-center">
                        {/* Kid-friendly generated character drawing */}
                        <div className="text-7xl sm:text-8xl select-none filter drop-shadow-md">🐰</div>
                        <div className="absolute -top-3 -right-3 bg-bento-teal text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold shadow-sm">
                          Active AI
                        </div>
                      </div>
                    </div>

                    {/* Progress floating badge */}
                    <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md rounded-xl py-1.5 px-3 border border-emerald-100 shadow-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-[10px] font-bold text-emerald-800">{current.generationProgress}</span>
                    </div>

                    {/* Subtle design grid lines */}
                    <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 pointer-events-none opacity-20">
                      {[...Array(16)].map((_, i) => (
                        <div key={i} className="border-t border-l border-emerald-400/40" />
                      ))}
                    </div>
                  </div>

                  {/* Settings tracks */}
                  <div className="space-y-2 text-left">
                    <div className="bg-bento-bg/30 p-2.5 rounded-xl border border-blue-50 flex items-center justify-between">
                      <span className="text-xs font-semibold text-bento-navy/60">Character:</span>
                      <span className="text-xs font-bold text-bento-navy bg-bento-teal/15 text-bento-teal px-2 py-0.5 rounded-full">{current.characterName}</span>
                    </div>
                    <div className="bg-bento-bg/30 p-2.5 rounded-xl border border-blue-50 flex items-center justify-between">
                      <span className="text-xs font-semibold text-bento-navy/60">Voice Track:</span>
                      <span className="text-xs font-bold text-bento-navy bg-sky-100 text-sky-600 px-2 py-0.5 rounded-full">{current.voiceTrack}</span>
                    </div>
                  </div>

                  {/* Playback timeline timeline tracks */}
                  <div className="bg-bento-navy text-white rounded-xl p-3 font-mono text-[10px] space-y-1">
                    <div className="flex items-center justify-between text-[9px] text-white/60">
                      <span>00:15 / 01:30</span>
                      <span className="text-bento-teal animate-pulse">● Rendering</span>
                    </div>
                    {/* Mini wave tracks */}
                    <div className="h-5 flex items-end gap-[2px] pt-1">
                      {[25, 45, 15, 85, 35, 65, 95, 20, 50, 75, 40, 10, 80, 55, 60, 90, 30, 70, 45, 15, 85, 20, 45, 60, 75, 30, 50].map((h, i) => (
                        <span
                          key={i}
                          style={{ height: `${h}%` }}
                          className={`w-full rounded-full transition-all duration-300 ${
                            i < 12 ? 'bg-bento-teal' : 'bg-neutral-700 animate-pulse'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
