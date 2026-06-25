import { Check, Star, Users, Shield, GraduationCap } from 'lucide-react';
import { Language } from '../types';

interface WhoIsItForProps {
  lang: Language;
}

export default function WhoIsItFor({ lang }: WhoIsItForProps) {
  const content = {
    vi: {
      title: 'Ai sẽ sử dụng nền tảng này?',
      subtitle: 'Nền tảng của chúng tôi là cầu nối công nghệ kết nối trẻ em, gia đình và nhà trường trong một môi trường số an toàn lành mạnh.',
      audiences: [
        {
          avatar: '👶',
          role: 'Trẻ em (3–10 tuổi)',
          intro: 'Học hỏi tự nhiên thông qua thế giới hình ảnh rực rỡ và âm thanh sinh động, kích thích trí tò mò lành mạnh.',
          benefits: [
            'Học tập chủ động qua các câu chuyện hoạt hình khoa học lý thú.',
            'Tham gia giải câu đố tư duy tăng phản xạ trí tuệ.',
            'Phát triển khả năng ngôn ngữ tự nhiên từ sớm.'
          ],
          color: 'bg-emerald-50 border-emerald-100 text-emerald-800',
          accent: 'emerald'
        },
        {
          avatar: '👨‍👩‍👧',
          role: 'Phụ huynh',
          intro: 'An tâm tuyệt đối khi cho bé tiếp cận công nghệ giải trí mà không lo lắng về độc hại hay quảng cáo xao nhãng.',
          benefits: [
            'Kiểm soát 100% nội dung kịch bản và thời lượng xem của bé.',
            'Dễ dàng tạo nội dung riêng theo sở thích cá nhân hóa của con.',
            'Đồng hành học tập cùng con thông qua kho học liệu gia đình.'
          ],
          color: 'bg-rose-50 border-rose-100 text-rose-800',
          accent: 'rose'
        },
        {
          avatar: '🏫',
          role: 'Trường mầm non & Tiểu học',
          intro: 'Nguồn tài nguyên bài giảng số phong phú, giúp giáo viên tiết kiệm 80% thời gian thiết kế bài học trực quan sinh động.',
          benefits: [
            'Kho học liệu trực quan bám sát khung chương trình giáo dục.',
            'Tự biên soạn nhanh video bài giảng chất lượng cao trong vài phút.',
            'Nâng cao uy tín đổi mới sáng tạo số của nhà trường.'
          ],
          color: 'bg-sky-50 border-sky-100 text-sky-800',
          accent: 'sky'
        }
      ]
    },
    en: {
      title: 'Who is KidStudio AI for?',
      subtitle: 'Our platform acts as a secure pedagogical bridge connecting children, families, and digital schools.',
      audiences: [
        {
          avatar: '👶',
          role: 'Children (3–10 years)',
          intro: 'Active natural acquisition through vibrant custom graphics and cheerful slow-paced audio narration.',
          benefits: [
            'Learn actively through science and values cartoon fairy tales.',
            'Engage in thinking-quiz cards to test comprehension reflex.',
            'Aquire bilingual skills and safe pronunciation naturally.'
          ],
          color: 'bg-emerald-50 border-emerald-100 text-emerald-800',
          accent: 'emerald'
        },
        {
          avatar: '👨‍👩‍👧',
          role: 'Parents',
          intro: 'Enjoy absolute peace of mind by letting children consume digital media without ad distractions or vulgar contents.',
          benefits: [
            'Moderate 100% of story scripts and child viewing budget.',
            'Generate personalized lessons tailored to your child’s hobbies.',
            'Co-learn with children through family-friendly resources.'
          ],
          color: 'bg-rose-50 border-rose-100 text-rose-800',
          accent: 'rose'
        },
        {
          avatar: '🏫',
          role: 'Preschools & Elementary',
          intro: 'An abundant source of interactive teaching slides and videos, saving teachers 80% of lesson preparation hours.',
          benefits: [
            'Digital teaching assets aligned with early education standards.',
            'Instantly create visuals for any local lesson topic in minutes.',
            'Uplift the school’s digital innovation reputation.'
          ],
          color: 'bg-sky-50 border-sky-100 text-sky-800',
          accent: 'sky'
        }
      ]
    }
  };

  const current = content[lang];

  return (
    <section className="py-16 sm:py-24 bg-white border border-blue-50 rounded-3xl" id="who-is-it-for">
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

        {/* Audience grids */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {current.audiences.map((aud, idx) => (
            <div
              key={idx}
              className="bg-bento-bg/25 rounded-3xl border border-blue-50 overflow-hidden flex flex-col hover:bg-white hover:border-bento-teal/40 hover:shadow-md transition-all duration-300"
            >
              {/* Header block */}
              <div className={`p-6 sm:p-8 border-b border-bento-navy/10 ${aud.color} text-center`}>
                <span className="text-5xl sm:text-6xl block mb-4 filter drop-shadow">{aud.avatar}</span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-bento-navy">
                  {aud.role}
                </h3>
                <p className="mt-3 text-xs sm:text-sm font-semibold font-sans leading-relaxed opacity-90 text-bento-navy/80">
                  {aud.intro}
                </p>
              </div>

              {/* Benefits list */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  {aud.benefits.map((benefit, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-3">
                      <span className={`p-0.5 rounded-full bg-bento-teal/10 text-bento-teal`}>
                        <Check className="w-4 h-4 font-black" />
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-bento-navy/70 font-sans leading-relaxed">
                        {benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
