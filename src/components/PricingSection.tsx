import { Check, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';
import { Language } from '../types';

interface PricingSectionProps {
  lang: Language;
  onScrollToDemo: () => void;
}

export default function PricingSection({ lang, onScrollToDemo }: PricingSectionProps) {
  const texts = {
    vi: {
      title: 'Bảng Giá Dịch Vụ',
      subtitle: 'Chọn gói dịch vụ phù hợp để mở khóa toàn bộ sức mạnh sáng tạo video giáo dục từ AI.',
      currency: 'đ',
      period: '/ tháng',
      free: 'Miễn phí',
      cta: 'Bắt đầu tạo video cho trẻ',
      note: 'Hủy đăng ký bất kỳ lúc nào. Không có phí ẩn phát sinh.',
      tiers: [
        {
          name: 'Starter',
          price: '0',
          desc: 'Phù hợp cho phụ huynh trải nghiệm bước đầu sáng tạo nội dung giáo dục.',
          badge: 'Trải nghiệm',
          features: [
            'Video mẫu giới hạn',
            '1 nhân vật hoạt hình mặc định',
            'Có đính kèm Watermark',
            'Hỗ trợ độ phân giải Standard (480p)',
            'Truy cập diễn đàn cộng đồng',
          ],
          popular: false,
          accent: 'border-blue-100 bg-white hover:border-bento-teal/30',
        },
        {
          name: 'Edu Pro',
          price: '199.000',
          desc: 'Lựa chọn lý tưởng cho giáo viên và gia đình cần biên soạn bài học hàng tuần.',
          badge: 'Khuyên Dùng',
          features: [
            '10–20 video chất lượng cao / tháng',
            'Mở khóa nhiều chủ đề học tập đa dạng',
            'Không dán watermark & Không quảng cáo',
            'Hỗ trợ nhiều giọng đọc AI sinh động',
            'Chất lượng kết xuất HD (720p)',
            'Hỗ trợ kỹ thuật 24/7',
          ],
          popular: true,
          accent: 'border-bento-teal bg-white ring-2 ring-bento-teal/20 shadow-lg hover:shadow-xl',
        },
        {
          name: 'School Premium',
          price: '499.000',
          desc: 'Tối ưu cho trường học, trung tâm Anh ngữ và các tổ chức giáo dục quy mô lớn.',
          badge: 'Chuyên Nghiệp',
          features: [
            'Video tạo không giới hạn',
            'Cá nhân hóa theo lớp / độ tuổi thông minh',
            'Đa ngôn ngữ & văn hóa bản địa hóa',
            'Dashboard phân tích chuyên sâu cho lớp học',
            'Chất lượng Full HD (1080p)',
            'Ưu tiên kết xuất đồ họa siêu tốc',
            'Bàn giao bản quyền thương mại',
          ],
          popular: false,
          accent: 'border-bento-navy bg-bento-navy text-white hover:bg-bento-navy/95',
        },
      ],
    },
    en: {
      title: 'Simple, Honest Pricing',
      subtitle: 'Choose the best plan to unlock full generative AI power for kid-friendly animated video tutorials.',
      currency: 'VND',
      period: '/ mo',
      free: 'Free',
      cta: 'Start creating videos for kids',
      note: 'Cancel anytime. No hidden setup charges apply.',
      tiers: [
        {
          name: 'Starter',
          price: '0',
          desc: 'Perfect for parents looking to experiment with AI-powered preschool lessons.',
          badge: 'Free Trial',
          features: [
            'Limited sample video downloads',
            '1 default cartoon character preset',
            'Watermark on output files',
            'Standard resolution rendering (480p)',
            'Community portal access',
          ],
          popular: false,
          accent: 'border-blue-100 bg-white hover:border-bento-teal/30',
        },
        {
          name: 'Edu Pro',
          price: '199,000',
          desc: 'Best for teachers and parents creating custom curriculum lessons weekly.',
          badge: 'Most Popular',
          features: [
            '10–20 high-quality videos / mo',
            'Unlock multiple interactive topics',
            'No watermarks & No ads forever',
            'Access all natural emotional voices',
            'High-definition video rendering (720p)',
            '24/7 tech support hotline',
          ],
          popular: true,
          accent: 'border-bento-teal bg-white ring-2 ring-bento-teal/20 shadow-lg hover:shadow-xl',
        },
        {
          name: 'School Premium',
          price: '499,000',
          desc: 'Optimized for primary schools, language centers, and large-scale educators.',
          badge: 'Enterprise',
          features: [
            'Unlimited video creation capacity',
            'Personalized by class / child age',
            'Multilingual and cultural localization',
            'In-depth student progress analytics panel',
            'Full HD rendering quality (1080p)',
            'Priority high-speed graphic rendering',
            'Commercial usage rights license',
          ],
          popular: false,
          accent: 'border-bento-navy bg-bento-navy text-white hover:bg-bento-navy/95',
        },
      ],
    },
  };

  const current = texts[lang];

  return (
    <section className="py-16 sm:py-24 bg-white border border-blue-50 rounded-3xl relative" id="pricing">
      {/* Decorative dots background */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none rounded-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <span className="bg-yellow-100 text-yellow-800 text-[11px] uppercase font-black tracking-widest py-1.5 px-3.5 rounded-full inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-yellow-600 fill-yellow-600" />
            7️⃣ Gói Dịch Vụ
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-bento-navy tracking-tight leading-tight">
            {current.title}
          </h2>
          <p className="text-base sm:text-lg text-bento-navy/60 font-sans">
            {current.subtitle}
          </p>
        </div>

        {/* Grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {current.tiers.map((tier, idx) => (
            <div
              key={idx}
              className={`border rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${tier.accent}`}
            >
              {/* Popular ribbon */}
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-bento-teal text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3 h-3 fill-white" />
                  {tier.badge}
                </div>
              )}

              {/* Top Details */}
              <div className="text-left space-y-5">
                <div className="flex items-center justify-between">
                  <span className={`font-display text-lg font-bold ${idx === 2 ? 'text-white' : 'text-bento-navy'}`}>
                    {tier.name}
                  </span>
                  {!tier.popular && (
                    <span className={`text-[10px] font-black uppercase tracking-wide px-2.5 py-1 rounded-lg ${
                      idx === 2 ? 'bg-white/10 text-bento-teal' : 'bg-bento-bg text-bento-navy/70'
                    }`}>
                      {tier.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1">
                  {tier.price === '0' ? (
                    <span className={`text-3xl sm:text-4xl font-black font-display ${idx === 2 ? 'text-white' : 'text-bento-navy'}`}>
                      {current.free}
                    </span>
                  ) : (
                    <>
                      <span className={`text-3xl sm:text-4xl font-black font-display ${idx === 2 ? 'text-white' : 'text-bento-navy'}`}>
                        {tier.price} {current.currency}
                      </span>
                      <span className={`text-xs font-semibold ${idx === 2 ? 'text-white/60' : 'text-bento-navy/60'}`}>
                        {current.period}
                      </span>
                    </>
                  )}
                </div>

                <p className={`text-xs sm:text-sm leading-relaxed ${idx === 2 ? 'text-white/75' : 'text-bento-navy/70'}`}>
                  {tier.desc}
                </p>

                {/* Features divider */}
                <div className={`h-[1px] w-full ${idx === 2 ? 'bg-white/10' : 'bg-bento-navy/10'}`} />

                {/* Features list */}
                <ul className="space-y-3 pt-2">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5">
                      <span className={`p-0.5 rounded-full shrink-0 ${
                        idx === 2 ? 'bg-white/10 text-bento-teal' : 'bg-bento-teal/10 text-bento-teal'
                      }`}>
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className={`text-xs sm:text-sm font-semibold leading-tight ${
                        idx === 2 ? 'text-white/80' : 'text-bento-navy/80'
                      }`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-8">
                <button
                  onClick={onScrollToDemo}
                  className={`w-full py-3 px-4 rounded-xl font-display text-sm font-bold shadow-sm transition-all duration-200 cursor-pointer ${
                    idx === 2
                      ? 'bg-bento-teal hover:bg-[#3dbbb0] text-white'
                      : tier.popular
                      ? 'bg-bento-teal hover:bg-[#3dbbb0] text-white shadow-bento-teal/20 hover:shadow-md'
                      : 'bg-bento-bg hover:bg-bento-navy/5 text-bento-navy border border-bento-navy/10'
                  }`}
                >
                  {current.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer Note */}
        <div className="mt-10 max-w-md mx-auto text-center flex items-center justify-center gap-1.5 text-xs text-bento-navy/50 bg-bento-bg/30 border border-blue-50 py-2.5 px-4 rounded-full">
          <AlertCircle className="w-4 h-4 text-bento-teal shrink-0" />
          <span>{current.note}</span>
        </div>
      </div>
    </section>
  );
}
