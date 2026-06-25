import { Shield, Coins, Zap, Share2, Lightbulb, Sparkles } from 'lucide-react';
import { Language } from '../types';

interface WhyUsSectionProps {
  lang: Language;
}

export default function WhyUsSection({ lang }: WhyUsSectionProps) {
  const content = {
    vi: {
      title: 'Lợi Thế Vượt Trội Từ KidStudio AI',
      subtitle: 'Khám phá lý do hàng ngàn phụ huynh và trường học tin tưởng lựa chọn chúng tôi để đồng hành giáo dục cho trẻ.',
      badge: '8️⃣ Ưu thế nổi bật',
      advantages: [
        {
          title: 'Nội dung an toàn, kiểm soát bằng AI',
          desc: 'Tích hợp bộ lọc từ khóa và kiểm duyệt hình ảnh đa tầng. Cam kết tuyệt đối 100% không bạo lực, không quảng cáo độc hại và phù hợp chuẩn giáo dục mầm non.',
          icon: Shield,
          color: 'bg-emerald-100 text-emerald-700 border-emerald-200/50',
        },
        {
          title: 'Chi phí cực thấp so với thủ công',
          desc: 'Tiết kiệm lên tới 95% ngân sách so với thuê họa sĩ vẽ tay hoặc ê-kíp làm phim chuyên nghiệp bên ngoài. Thích hợp cho mọi ngân sách gia đình và nhà trường.',
          icon: Coins,
          color: 'bg-amber-100 text-amber-700 border-amber-200/50',
        },
        {
          title: 'Tạo video trong vài phút',
          desc: 'Chỉ mất 2-3 phút từ khâu lên ý tưởng bài viết tới video hoàn chỉnh. Không cần cài đặt phần mềm chỉnh sửa đồ họa nặng nề hay chờ đợi render hàng tiếng đồng hồ.',
          icon: Zap,
          color: 'bg-sky-100 text-sky-700 border-sky-200/50',
        },
        {
          title: 'Dễ mở rộng cho nhiều quốc gia',
          desc: 'Nhanh chóng chuyển ngữ và điều chỉnh bối cảnh lịch sử, địa lý phù hợp văn hóa của nhiều quốc gia. Lý tưởng cho các chương trình liên kết quốc tế.',
          icon: Share2,
          color: 'bg-purple-100 text-purple-700 border-purple-200/50',
        },
        {
          title: 'Phù hợp giáo dục hiện đại',
          desc: 'Áp dụng phương pháp trực quan sinh động (Visual Learning) kích thích trí tò mò, tăng tỷ lệ tiếp thu bài học lên 300% so với phương pháp đọc viết truyền thống.',
          icon: Lightbulb,
          color: 'bg-rose-100 text-rose-700 border-rose-200/50',
        },
      ],
    },
    en: {
      title: 'Why Choose KidStudio AI?',
      subtitle: 'Discover why thousands of schools and parents trust our responsive AI pipeline for active early learning.',
      badge: '8️⃣ Competitive Edge',
      advantages: [
        {
          title: 'Safe Content Checked by AI Filters',
          desc: 'Multilayer safety parameters ensure 100% kid-friendly text, images, and audios. Guaranteed safe learning environments without ads or explicit content.',
          icon: Shield,
          color: 'bg-emerald-100 text-emerald-700 border-emerald-200/50',
        },
        {
          title: 'Unbelievably Low Production Cost',
          desc: 'Saves up to 95% of budgeting expenses compared to traditional outsourcing graphic design squads or voice acting agencies.',
          icon: Coins,
          color: 'bg-amber-100 text-amber-700 border-amber-200/50',
        },
        {
          title: 'Render Lessons in Minutes',
          desc: 'Takes only 2 minutes from typing a curriculum idea to downloading standard high-res animations. Completely bypasses heavy local hardware render needs.',
          icon: Zap,
          color: 'bg-sky-100 text-sky-700 border-sky-200/50',
        },
        {
          title: 'Seamless Global Scale',
          desc: 'Instantly translates text and aligns character clothes, landscapes, and traditional norms to sound perfectly authentic in diverse countries.',
          icon: Share2,
          color: 'bg-purple-100 text-purple-700 border-purple-200/50',
        },
        {
          title: 'Suited for Active Modern Classrooms',
          desc: 'Leverages visual storytelling and adaptive quiz logic that elevate childhood engagement metrics by 3x versus standard flat reading.',
          icon: Lightbulb,
          color: 'bg-rose-100 text-rose-700 border-rose-200/50',
        },
      ],
    },
  };

  const current = content[lang];

  return (
    <section className="py-16 sm:py-24 bg-bento-bg/30 border border-blue-50 rounded-3xl relative overflow-hidden" id="why-us">
      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-bento-teal/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <span className="bg-emerald-100 text-emerald-800 text-[11px] uppercase font-black tracking-widest py-1.5 px-3.5 rounded-full inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
            {current.badge}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-bento-navy tracking-tight leading-tight">
            {current.title}
          </h2>
          <p className="text-base sm:text-lg text-bento-navy/60 font-sans">
            {current.subtitle}
          </p>
        </div>

        {/* Bento Grid: 2 columns above, 3 columns below, or dynamic flex */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {current.advantages.map((adv, idx) => {
            const Icon = adv.icon;
            // Let's make the first 2 cards span larger width if it fits, or let them render as elegant balanced grid cells
            const isWide = idx < 2;
            return (
              <div
                key={idx}
                className={`bg-white rounded-3xl border border-blue-50 p-6 sm:p-8 hover:shadow-sm hover:border-bento-teal/30 transition-all duration-300 text-left flex flex-col justify-between group relative overflow-hidden ${
                  isWide ? 'md:col-span-1 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8' : ''
                }`}
              >
                {/* Decorative glow */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-bento-teal/5 rounded-full blur-lg pointer-events-none group-hover:scale-150 transition-transform" />

                <div className={`flex flex-col gap-4 ${isWide ? 'lg:flex-row lg:items-start lg:gap-6' : ''}`}>
                  {/* Icon Block */}
                  <div className="shrink-0">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${adv.color} shadow-sm transform group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5.5 h-5.5" />
                    </div>
                  </div>

                  {/* Texts */}
                  <div className="space-y-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-bento-navy group-hover:text-bento-teal transition-colors">
                      {adv.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-bento-navy/70 leading-relaxed font-sans">
                      {adv.desc}
                    </p>
                  </div>
                </div>

                {/* Additional micro decorative badge for wide items */}
                {isWide && (
                  <div className="mt-4 lg:mt-0 shrink-0 bg-bento-bg text-bento-navy/60 text-[10px] font-mono font-bold px-3 py-1 rounded-full w-fit self-end lg:self-start">
                    Verified Safe
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
