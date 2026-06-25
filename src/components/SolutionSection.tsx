import { BookOpen, Palette, Bot, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';

interface SolutionSectionProps {
  lang: Language;
}

export default function SolutionSection({ lang }: SolutionSectionProps) {
  const content = {
    vi: {
      title: 'Nền tảng AI tạo video giáo dục dành riêng cho trẻ em',
      subtitle: 'Một giải pháp toàn diện kết hợp công nghệ AI tiên tiến và phương pháp giáo dục hiện đại để đem lại sự an tâm tuyệt đối.',
      cards: [
        {
          icon: BookOpen,
          badge: '📖 Nội dung giáo dục',
          title: 'Kịch bản chuẩn khoa học',
          desc: 'AI được huấn luyện với kiến thức sư phạm mầm non và tiểu học, tự động soạn thảo câu chuyện nuôi dưỡng đạo đức, khoa học vui và bài học kỹ năng.',
          points: [
            'Nội dung ngắn gọn, dễ nhớ',
            'Kiểm duyệt từ chuyên gia sư phạm',
            'Phù hợp tâm sinh lý lứa tuổi'
          ],
          color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
          bulletColor: 'text-emerald-500 bg-emerald-100/50'
        },
        {
          icon: Palette,
          badge: '🎨 Hoạt hình sinh động',
          title: 'Mỹ thuật ngộ nghĩnh, an toàn',
          desc: 'Tự động tạo nhân vật hoạt hình dễ thương, màu sắc pastel ấm áp dịu mắt, tránh kích thích thị giác mạnh làm trẻ mỏi mắt hay kích động.',
          points: [
            'Bảng màu pastel dịu nhẹ an toàn',
            'Tạo hình nhân vật thân thiện',
            'Chuyển động mượt mà chậm rãi'
          ],
          color: 'bg-amber-50 text-amber-600 border-amber-100',
          bulletColor: 'text-amber-500 bg-amber-100/50'
        },
        {
          icon: Bot,
          badge: '🤖 AI tự động hóa',
          title: 'Lồng tiếng & Ghép video tức thì',
          desc: 'Chuyển văn bản thành giọng đọc truyền cảm chuẩn phát âm, lồng tiếng chậm và rõ ràng. Toàn bộ quy trình dựng video hoàn tất trong vài phút.',
          points: [
            'Giọng đọc chuẩn, ấm áp, ngắt nghỉ đúng',
            'Sản xuất tự động không cần kỹ năng',
            'Xuất bản đa dạng định dạng màn hình'
          ],
          color: 'bg-sky-50 text-sky-600 border-sky-100',
          bulletColor: 'text-sky-500 bg-sky-100/50'
        }
      ],
      trustNotice: 'Nội dung luôn được kiểm duyệt khắt khe: Không bao lực - Không quảng cáo - Không hành vi tiêu cực.'
    },
    en: {
      title: 'AI Educational Video Platform Tailored for Kids',
      subtitle: 'A comprehensive ecosystem fusing advanced AI generative technologies with secure kid-first pedagogical methodologies.',
      cards: [
        {
          icon: BookOpen,
          badge: '📖 Educational Content',
          title: 'Pedagogy-Compliant Scripts',
          desc: 'AI trained specifically on preschool curricula to instantly compose high-quality stories promoting moral values, math tricks, and cognitive growth.',
          points: [
            'Simple sentences, highly memorable',
            'Moderated by child educators',
            'Customized by exact child age'
          ],
          color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
          bulletColor: 'text-emerald-500 bg-emerald-100/50'
        },
        {
          icon: Palette,
          badge: '🎨 Vivid Animations',
          title: 'Safe, Warm Cartoon Graphics',
          desc: 'Generates super friendly character styles using soft pastel aesthetics, avoiding fast flashings and over-saturated neon colors to protect kids eyesight.',
          points: [
            'Eye-safe warm pastel palette',
            'Lovely friendly cartoon actors',
            'Slower pacing transitions'
          ],
          color: 'bg-amber-50 text-amber-600 border-amber-100',
          bulletColor: 'text-amber-500 bg-amber-100/50'
        },
        {
          icon: Bot,
          badge: '🤖 AI Automation',
          title: 'Instant Narrated Video Sync',
          desc: 'Transforms text to clear natural speaking children voices. Auto synthesizes graphics, subtitles, and voices into single formatted videos in minutes.',
          points: [
            'Calm, slow, and accurate pronunciation',
            'No design/editing skills required',
            'Multi-device screen layouts output'
          ],
          color: 'bg-sky-50 text-sky-600 border-sky-100',
          bulletColor: 'text-sky-500 bg-sky-100/50'
        }
      ],
      trustNotice: 'Strict Content Policy: 100% Ad-Free - Non-Violent - Encouraging Active Positive Habits Only.'
    }
  };

  const current = content[lang];

  return (
    <section className="py-16 sm:py-24 bg-white border border-blue-50 rounded-3xl relative" id="solution">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl font-black text-bento-navy tracking-tight leading-tight">
            {current.title}
          </h2>
          <p className="text-base sm:text-lg text-bento-navy/60 font-sans">
            {current.subtitle}
          </p>
        </div>

        {/* 3 Main Pillars */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {current.cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="bg-bento-bg/25 rounded-3xl border border-blue-50 p-6 sm:p-8 flex flex-col hover:bg-white hover:border-bento-teal/40 transition-all duration-300"
              >
                {/* Badge Header */}
                <div className="mb-4">
                  <span className={`inline-block px-3.5 py-1 text-xs font-bold rounded-full ${card.color}`}>
                    {card.badge}
                  </span>
                </div>

                {/* Card Icon and Title */}
                <div className="flex items-center gap-3.5 mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${card.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-bento-navy">
                    {card.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-sm text-bento-navy/70 font-sans leading-relaxed mb-6">
                  {card.desc}
                </p>

                {/* Bullet Points */}
                <div className="mt-auto pt-6 border-t border-bento-navy/10 space-y-3">
                  {card.points.map((point, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2.5">
                      <span className={`p-0.5 rounded-full ${card.bulletColor}`}>
                        <CheckCircle2 className="w-4 h-4 text-bento-teal" />
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-bento-navy/80 font-sans leading-tight">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 sm:mt-14 max-w-2xl mx-auto text-center bg-emerald-50/50 border border-emerald-100 rounded-2xl py-3 px-6 text-xs sm:text-sm text-emerald-800 font-sans font-medium flex items-center justify-center gap-2">
          <span className="text-lg">🛡️</span>
          <span>{current.trustNotice}</span>
        </div>
      </div>
    </section>
  );
}
