import { X, Play, Sparkles, Star, Film } from 'lucide-react';
import { Language } from '../types';

interface SampleVideosModalProps {
  lang: Language;
  onClose: () => void;
  onSelectStory: (id: string) => void;
}

export default function SampleVideosModal({ lang, onClose, onSelectStory }: SampleVideosModalProps) {
  const content = {
    vi: {
      title: 'Kho Video Hoạt Hình Giáo Dục Mẫu',
      subtitle: 'Chọn một video mẫu bên dưới để xem chất lượng chuyển động, lồng tiếng và nội dung giáo dục do AI tự động biên soạn.',
      btnTryThis: 'Dùng thử bài học này ngay',
      statDuration: 'Thời lượng:',
      statAge: 'Độ tuổi khuyên dùng:',
      sec: 'giây',
      samples: [
        {
          id: 'rabbit',
          title: 'Bài học: Chú Thỏ Thông Minh',
          icon: '🐰',
          age: '3-6 tuổi',
          duration: '90',
          focus: 'Kỹ năng tự bảo vệ',
          color: 'bg-emerald-50 border-emerald-100 text-emerald-700'
        },
        {
          id: 'clouds',
          title: 'Khoa học: Vì sao mây lại bay?',
          icon: '☁️',
          age: '5-8 tuổi',
          duration: '110',
          focus: 'Khám phá tự nhiên',
          color: 'bg-sky-50 border-sky-100 text-sky-700'
        },
        {
          id: 'banhchung',
          title: 'Văn hóa: Sự tích Bánh Chưng Bánh Giầy',
          icon: '🌾',
          age: '6-10 tuổi',
          duration: '150',
          focus: 'Lịch sử & Đạo lý',
          color: 'bg-amber-50 border-amber-100 text-amber-700'
        }
      ]
    },
    en: {
      title: 'AI Cartoon Video Gallery',
      subtitle: 'Pick a sample card below to experience the animation fluency, gentle vocal narration, and pedagogic flow generated fully by AI.',
      btnTryThis: 'Load this lesson in Lab',
      statDuration: 'Duration:',
      statAge: 'Recommended Age:',
      sec: 'seconds',
      samples: [
        {
          id: 'rabbit',
          title: 'Value: The Smart Little Rabbit',
          icon: '🐰',
          age: '3-6 yrs',
          duration: '90',
          focus: 'Self-protection skills',
          color: 'bg-emerald-50 border-emerald-100 text-emerald-700'
        },
        {
          id: 'clouds',
          title: 'Science: Why Do Clouds Float?',
          icon: '☁️',
          age: '5-8 yrs',
          duration: '110',
          focus: 'Natural Exploration',
          color: 'bg-sky-50 border-sky-100 text-sky-700'
        },
        {
          id: 'banhchung',
          title: 'Culture: Legend of Banh Chung',
          icon: '🌾',
          age: '6-10 yrs',
          duration: '150',
          focus: 'History & Filial piety',
          color: 'bg-amber-50 border-amber-100 text-amber-700'
        }
      ]
    }
  };

  const current = content[lang];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-bento-navy/60 backdrop-blur-sm animate-in fade-in duration-200" id="sample-modal-overlay">
      <div className="relative bg-white rounded-3xl border border-blue-50 shadow-2xl max-w-2xl w-full p-6 sm:p-8 overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Decorative corner blur */}
        <div className="absolute -top-12 -left-12 w-32 h-32 rounded-full bg-blue-100/20 blur-xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-bento-navy/40 hover:text-bento-navy bg-bento-bg/50 hover:bg-bento-bg border border-blue-50 rounded-full transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content Header */}
        <div className="text-center space-y-3 mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-bento-teal/10 text-bento-teal border border-bento-teal/20 shadow-inner mb-2 animate-bounce">
            <Film className="w-6 h-6" />
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-black text-bento-navy">
            {current.title}
          </h3>
          <p className="text-xs sm:text-sm text-bento-navy/60 font-sans leading-relaxed max-w-md mx-auto">
            {current.subtitle}
          </p>
        </div>

        {/* Gallery Cards */}
        <div className="grid grid-cols-1 gap-4">
          {current.samples.map((sample) => (
            <div
              key={sample.id}
              className="bg-bento-bg/25 border border-blue-50 hover:border-bento-teal/40 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all hover:bg-white hover:shadow-sm"
            >
              {/* Left detail */}
              <div className="flex items-center gap-4 text-left">
                <span className="text-4xl filter drop-shadow">{sample.icon}</span>
                <div>
                  <h4 className="font-display text-sm sm:text-base font-bold text-bento-navy">
                    {sample.title}
                  </h4>
                  <div className="flex flex-wrap gap-2 mt-1.5 text-[10px] sm:text-xs text-bento-navy/60">
                    <span className="px-2.5 py-0.5 bg-white border border-blue-50 rounded-full font-semibold">
                      🎯 {sample.focus}
                    </span>
                    <span className="px-2.5 py-0.5 bg-bento-teal/10 text-bento-teal rounded-full font-semibold">
                      🧒 {sample.age}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => {
                  onSelectStory(sample.id);
                  onClose();
                }}
                className="w-full sm:w-auto px-4 py-2.5 bg-bento-teal hover:bg-[#3dbbb0] text-white font-display text-xs font-bold rounded-xl shadow-sm flex items-center justify-center gap-1.5 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white pl-0.5" />
                {current.btnTryThis}
              </button>
            </div>
          ))}
        </div>

        {/* Bottom indicator */}
        <p className="mt-6 text-center text-[10px] text-bento-navy/40 font-sans italic flex items-center justify-center gap-1">
          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
          {lang === 'vi' ? 'Không cần cài đặt ứng dụng - Chạy mượt mà trực tiếp trên mọi trình duyệt.' : 'No install required - Plays instantly on all mobile/desktop devices.'}
        </p>
      </div>
    </div>
  );
}
