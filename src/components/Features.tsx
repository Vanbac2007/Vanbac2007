import { Brain, Volume2, Sparkles, Filter, Globe, Share2 } from 'lucide-react';
import { Language } from '../types';

interface FeaturesProps {
  lang: Language;
}

export default function Features({ lang }: FeaturesProps) {
  const content = {
    vi: {
      title: 'Tính năng nổi bật vượt trội',
      subtitle: 'Được thiết kế tỉ mỉ bởi đội ngũ chuyên gia công nghệ và cố vấn sư phạm hàng đầu.',
      features: [
        {
          icon: Brain,
          title: 'AI Story & Lesson Generator',
          desc: 'Tự động biên soạn kịch bản truyện kể cổ tích hoặc bài học khoa học tự nhiên theo công thức sư phạm tối ưu.',
          color: 'text-rose-500 bg-rose-50 border-rose-100',
        },
        {
          icon: Volume2,
          title: 'Text-to-Speech cho trẻ em',
          desc: 'Giọng đọc AI bản quyền có ngữ điệu chậm rãi, ấm áp, ngắt nghỉ đúng chỗ giúp trẻ dễ dàng học từ vựng và bắt chước phát âm.',
          color: 'text-amber-500 bg-amber-50 border-amber-100',
        },
        {
          icon: Sparkles,
          title: 'Cartoon Character Generator',
          desc: 'Tạo hình nhân vật hoạt hình 2D/3D dễ thương chỉ từ mô tả văn bản ngắn, giữ phong cách mỹ thuật nhất quán xuyên suốt.',
          color: 'text-emerald-500 bg-emerald-50 border-emerald-100',
        },
        {
          icon: Filter,
          title: 'Age-based Content Filtering',
          desc: 'Bộ lọc thông minh phân loại chính xác mức độ nhận thức của trẻ (3-5 tuổi, 6-8 tuổi, 9-10 tuổi) để lựa chọn từ vựng phù hợp.',
          color: 'text-sky-500 bg-sky-50 border-sky-100',
        },
        {
          icon: Globe,
          title: 'Multi-language Support',
          desc: 'Học ngoại ngữ tự nhiên thông qua tính năng dịch chuyển ngữ tức thì, hỗ trợ Tiếng Anh, Tiếng Việt, Tiếng Nhật, Tiếng Hàn.',
          color: 'text-purple-500 bg-purple-50 border-purple-100',
        },
        {
          icon: Share2,
          title: 'Auto Video Publishing',
          desc: 'Tự động ghép ảnh nền, nhân vật chuyển động, phụ đề và giọng đọc khớp từng giây để xuất bản luồng video HD hoàn chỉnh.',
          color: 'text-rose-500 bg-rose-50 border-rose-100',
        }
      ]
    },
    en: {
      title: 'Remarkable Core Features',
      subtitle: 'Meticulously crafted by top-tier software engineers and child psychology pedagogy advisors.',
      features: [
        {
          icon: Brain,
          title: 'AI Story & Lesson Generator',
          desc: 'Automatically drafts bedtime fairytales or interesting STEM science stories based on optimized pedagogic structures.',
          color: 'text-rose-500 bg-rose-50 border-rose-100',
        },
        {
          icon: Volume2,
          title: 'Safe Text-to-Speech',
          desc: 'Proprietary calm, slow, and expressive AI narrator voices designed specifically to teach spelling and pronunciation.',
          color: 'text-amber-500 bg-amber-50 border-amber-100',
        },
        {
          icon: Sparkles,
          title: 'Cartoon Character Generator',
          desc: 'Compiles custom chibi character art styles from simple text instructions, maintaining consistent vector looks across scenes.',
          color: 'text-emerald-500 bg-emerald-50 border-emerald-100',
        },
        {
          icon: Filter,
          title: 'Age-based Content Filtering',
          desc: 'Smart algorithms categorize content precisely by age milestones (3-5 yrs, 6-8 yrs, 9-10 yrs) to filter word difficulty.',
          color: 'text-sky-500 bg-sky-50 border-sky-100',
        },
        {
          icon: Globe,
          title: 'Multi-language Support',
          desc: 'Promotes language acquisition seamlessly by rendering multi-lingual channels (Vietnamese, English, Korean, Japanese).',
          color: 'text-purple-500 bg-purple-50 border-purple-100',
        },
        {
          icon: Share2,
          title: 'Auto Video Publishing',
          desc: 'Instantly sequences audio tracks, scrolling subtitles, and custom character motions into formatted HD videos.',
          color: 'text-rose-500 bg-rose-50 border-rose-100',
        }
      ]
    }
  };

  const current = content[lang];

  return (
    <section className="py-16 sm:py-24 bg-white border border-blue-50 rounded-3xl" id="features">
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

        {/* Features Bento Grid */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {current.features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="bg-bento-bg/25 rounded-3xl border border-blue-50 p-6 sm:p-8 hover:bg-white hover:border-bento-teal/40 hover:shadow-sm transition-all duration-300 flex flex-col group"
              >
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center border text-bento-teal bg-bento-teal/10 border-bento-teal/20 mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-bento-navy mb-3 group-hover:text-bento-teal transition-colors">
                  {feat.title}
                </h3>
                <p className="text-sm text-bento-navy/70 font-sans leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
