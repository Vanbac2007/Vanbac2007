import { ShieldAlert, VideoOff, PlaySquare, AlertCircle, Ban, BookOpen } from 'lucide-react';
import { Language } from '../types';

interface ProblemSectionProps {
  lang: Language;
}

export default function ProblemSection({ lang }: ProblemSectionProps) {
  const content = {
    vi: {
      title: 'Phụ huynh đang lo điều gì khi cho trẻ xem video?',
      subtitle: 'Sự bùng nổ của nội dung số không được kiểm duyệt đang đặt ra nhiều rủi ro cho tư duy của trẻ em.',
      problems: [
        {
          icon: ShieldAlert,
          title: 'Nội dung không kiểm soát',
          desc: 'Nhiều video ẩn chứa bạo lực, phản cảm hoặc thử thách nguy hiểm trà trộn vào các kênh hoạt hình lành mạnh.',
          color: 'text-red-500 bg-red-50 border-red-100',
        },
        {
          icon: VideoOff,
          title: 'Giải trí vô bổ, thiếu học tập',
          desc: 'Hầu hết nội dung chỉ nhằm mục đích giữ chân trẻ xem lâu nhất có thể mà không truyền tải giá trị kiến thức hay tư duy.',
          color: 'text-amber-500 bg-amber-50 border-amber-100',
        },
        {
          icon: Ban,
          title: 'Quá nhiều quảng cáo xao nhãng',
          desc: 'Quảng cáo cờ bạc, thực phẩm không tốt liên tục chen ngang làm trẻ mất tập trung và dễ tò mò nhấp vào liên kết lạ.',
          color: 'text-rose-500 bg-rose-50 border-rose-100',
        },
        {
          icon: AlertCircle,
          title: 'Không phù hợp độ tuổi',
          desc: 'Các công cụ lọc nội dung hiện tại quá sơ sài, khiến trẻ 3 tuổi dễ dàng xem nhầm các chủ đề phức tạp của trẻ 12 tuổi.',
          color: 'text-purple-500 bg-purple-50 border-purple-100',
        },
        {
          icon: BookOpen,
          title: 'Giáo viên thiếu học liệu trực quan',
          desc: 'Các trường mầm non & tiểu học mất quá nhiều thời gian để tự thiết kế video bài giảng thu hút mà an toàn cho học sinh.',
          color: 'text-sky-500 bg-sky-50 border-sky-100',
        },
      ],
      warningLabel: 'CẢNH BÁO TỪ CHUYÊN GIA',
      warningText: 'Xem quá nhiều nội dung thụ động, thiếu tính tương tác lành mạnh sẽ kìm hãm khả năng tập trung và tư duy phản biện của trẻ từ sớm.',
    },
    en: {
      title: "What worries parents about their children's screen time?",
      subtitle: 'The explosion of uncensored digital content poses high risks to childrens mental growth and safe development.',
      problems: [
        {
          icon: ShieldAlert,
          title: 'Uncontrolled & Unsafe Content',
          desc: 'Many videos contain hidden violence, vulgarity, or dangerous viral challenges disguised as harmless cartoons.',
          color: 'text-red-500 bg-red-50 border-red-100',
        },
        {
          icon: VideoOff,
          title: 'Pure Entertainment, No Value',
          desc: 'Most contents are designed purely to hook kids with addictive visuals, lacking educational depth and active thinking.',
          color: 'text-amber-500 bg-amber-50 border-amber-100',
        },
        {
          icon: Ban,
          title: 'Intrusing Ads & Distractions',
          desc: 'Frequent inappropriate pop-ups interrupt learning flows, encouraging unwanted spending or clicking unsafe links.',
          color: 'text-rose-500 bg-rose-50 border-rose-100',
        },
        {
          icon: AlertCircle,
          title: 'Vague Age Filtering',
          desc: 'Basic search algorithms often mix simplified toddlers videos with complex story materials suitable for older ages.',
          color: 'text-purple-500 bg-purple-50 border-purple-100',
        },
        {
          icon: BookOpen,
          title: 'Teachers Lack Learning Media',
          desc: 'Preschools and elementary teachers struggle to find or create visually rich, high-quality lessons matching local curricula.',
          color: 'text-sky-500 bg-sky-50 border-sky-100',
        },
      ],
      warningLabel: 'EXPERT WARNING',
      warningText: 'Passive consumption of poorly-moderated media weakens focus span and hinders developmental imagination and active curiosity.',
    },
  };

  const current = content[lang];

  return (
    <section className="py-16 sm:py-24 bg-white border border-blue-50 rounded-3xl" id="problem">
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

        {/* Problems Layout */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {current.problems.map((prob, idx) => {
            const Icon = prob.icon;
            const isLastCenter = idx === current.problems.length - 1;
            return (
              <div
                key={idx}
                className={`group bg-bento-bg/30 border border-blue-50 rounded-3xl p-6 sm:p-8 hover:border-bento-teal/40 hover:bg-white hover:shadow-md transition-all duration-300 ${
                  isLastCenter ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center border ${prob.color} mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-bento-navy mb-3 group-hover:text-bento-teal transition-colors">
                  {prob.title}
                </h3>
                <p className="text-sm text-bento-navy/70 font-sans leading-relaxed">
                  {prob.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Expert Warning Banner */}
        <div className="mt-12 sm:mt-16 bg-bento-teal/10 border border-bento-teal/20 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6">
          <span className="shrink-0 px-4 py-2 bg-bento-teal text-white font-display text-xs sm:text-sm font-black tracking-widest rounded-xl">
            {current.warningLabel}
          </span>
          <p className="text-sm sm:text-base text-bento-navy font-sans font-medium text-center md:text-left leading-relaxed">
            "{current.warningText}"
          </p>
        </div>
      </div>
    </section>
  );
}
