import { Cpu, Mic, Video, BarChart4, ChevronRight } from 'lucide-react';
import { Language } from '../types';

interface TechnologyProps {
  lang: Language;
}

export default function Technology({ lang }: TechnologyProps) {
  const content = {
    vi: {
      title: 'Ứng dụng AI & Data Science trong giáo dục trẻ em',
      subtitle: 'Chúng tôi kết hợp nghiên cứu khoa học hành vi và công nghệ Generative AI để kiến tạo nên tiêu chuẩn giáo dục số hoàn toàn mới.',
      techs: [
        {
          icon: Cpu,
          title: 'NLP tạo nội dung học tập',
          desc: 'Công nghệ xử lý ngôn ngữ tự nhiên (NLP) phân tích cốt truyện, tự động chuyển thể ngữ pháp phức tạp thành câu đơn giản, giàu tính tượng hình phù hợp với từng độ tuổi của trẻ.',
          metric: 'Độ chính xác từ vựng 99.8%',
        },
        {
          icon: Mic,
          title: 'Text-to-Speech chuẩn phát âm',
          desc: 'Hệ thống tổng hợp giọng nói sư phạm điều chỉnh độ cao tần số âm thanh, tốc độ đọc lý tưởng (120 từ/phút) giúp trẻ tiếp thu trọn vẹn và tránh mệt mỏi thính giác.',
          metric: 'Tốc độ lý tưởng 120 từ/phút',
        },
        {
          icon: Video,
          title: 'Image & Video Generation',
          desc: 'Mô hình khuếch tán (Diffusion Models) được tinh chỉnh cục bộ để kết xuất hình ảnh nhân vật nhất quán, tối ưu hóa độ bão hòa màu sắc pastel bảo vệ mắt trẻ.',
          metric: 'Màu sắc Pastel bảo vệ mắt',
        },
        {
          icon: BarChart4,
          title: 'Data Science & Analytics',
          desc: 'Thuật toán phân tích dữ liệu theo dõi mức độ tương tác đối thoại của bé, tự động tối ưu hóa độ dài câu chuyện và đề xuất bài đố vui tăng cường trí thông minh.',
          metric: 'Cá nhân hóa theo phản xạ học tập',
        }
      ],
      aiBadge: '🔬 KHOA HỌC DẪN ĐẦU',
      learnMore: 'Tìm hiểu về triết lý sư phạm an toàn',
    },
    en: {
      title: 'AI & Data Science Applied in Children Pedagogy',
      subtitle: 'We bridge rigorous child behavioral research with advanced Generative AI architectures to define a secure, highly-personalized digital standard.',
      techs: [
        {
          icon: Cpu,
          title: 'NLP Curriculum Adaptation',
          desc: 'Advanced Natural Language Processing structures scripts by mapping complexity to exact age milestones, ensuring easy vocabulary comprehension and vocabulary pacing.',
          metric: '99.8% Age-adapted Accuracy',
        },
        {
          icon: Mic,
          title: 'Pedagogical Voice Synthesis',
          desc: 'Audio synthesis engine adjusts pitch frequencies and models a calm tempo (120 words/minute) to maximize cognitive retention and protect auditory senses.',
          metric: '120 wpm Auditory Tempo',
        },
        {
          icon: Video,
          title: 'Consistant Visual Rendering',
          desc: 'Generative Diffusion models customized with localized constraints to output friendly cartoon vectors and eye-safe pastel balances.',
          metric: 'Eye-safe Pastel Balance',
        },
        {
          icon: BarChart4,
          title: 'Data Science & Analytics',
          desc: 'Analytical algorithms measure interaction rates and comprehension responses, dynamically optimizing lesson lengths and adapting cognitive puzzle challenges.',
          metric: 'Dynamic Reflex Adaptation',
        }
      ],
      aiBadge: '🔬 SCIENTIFIC EXCELLENCE',
      learnMore: 'Discover our safe kid-first pedagogy paper',
    }
  };

  const current = content[lang];

  return (
    <section className="py-16 sm:py-24 bg-white border border-blue-50 rounded-3xl" id="technology">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-bento-teal/10 text-bento-teal text-xs font-bold rounded-full tracking-wider uppercase">
            {current.aiBadge}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-bento-navy tracking-tight leading-tight">
            {current.title}
          </h2>
          <p className="text-base sm:text-lg text-bento-navy/60 font-sans">
            {current.subtitle}
          </p>
        </div>

        {/* Tech features split grid */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {current.techs.map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <div
                key={idx}
                className="bg-bento-bg/25 rounded-3xl border border-blue-50 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 hover:bg-white hover:border-bento-teal/40 transition-all duration-300"
              >
                {/* Tech Icon */}
                <div className="shrink-0">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-bento-teal/10 text-bento-teal rounded-2xl flex items-center justify-center border border-bento-teal/20 shadow-sm">
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                </div>

                {/* Tech Content */}
                <div className="space-y-3.5 text-left">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-bento-navy">
                    {tech.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-bento-navy/70 font-sans leading-relaxed">
                    {tech.desc}
                  </p>
                  <div className="pt-2">
                    <span className="inline-block px-3 py-1 bg-bento-teal/10 text-bento-teal font-mono text-[11px] font-bold rounded-lg border border-bento-teal/20">
                      📊 {tech.metric}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to action paper link */}
        <div className="mt-12 text-center">
          <button className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-bento-teal hover:text-[#3dbbb0] transition-colors font-sans hover:underline group cursor-pointer">
            <span>{current.learnMore}</span>
            <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
