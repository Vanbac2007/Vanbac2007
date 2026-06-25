import React, { useState } from 'react';
import { Mail, Sparkles, Send, Heart, Tv, Phone, MapPin, Youtube, Facebook, Video } from 'lucide-react';
import { Language } from '../types';

interface FooterProps {
  lang: Language;
}

export default function Footer({ lang }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const texts = {
    vi: {
      intro: 'KidStudio AI là startup công nghệ giáo dục (EdTech) tiên phong ứng dụng Generative AI tạo sinh vào giáo dục mầm non và tiểu học tại Việt Nam. Chúng tôi cam kết đồng hành cùng nhà trường và phụ huynh mang đến giải pháp học trực quan sinh động, khơi nguồn sáng tạo vô tận và an toàn tuyệt đối cho trẻ thơ.',
      col1Title: 'Nền tảng',
      col1Item1: 'Trải nghiệm Lab',
      col1Item2: 'Thư viện bài học',
      col1Item3: 'Kho ảnh mẫu',
      col1Item4: 'Học liệu cho giáo viên',
      col2Title: 'Pháp lý & Liên hệ',
      col2Item1: 'Chính sách bảo mật (COPPA)',
      col2Item2: 'Điều khoản sử dụng',
      col2Item3: 'Tiêu chuẩn an toàn trẻ em',
      newsletterTitle: 'Đăng ký nhận học liệu hữu ích',
      newsletterPlaceholder: 'Nhập email của phụ huynh hoặc trường học...',
      newsletterBtn: 'Đăng ký',
      newsletterSuccess: 'Đăng ký thành công! KidStudio AI sẽ gửi tài liệu học tập bổ ích tới hòm thư của bạn.',
      copyright: '© 2026 KidStudio AI. Thiết kế với tình yêu dành cho sự phát triển an toàn của thế hệ trẻ.',
      contactHeader: 'Thông tin liên hệ',
    },
    en: {
      intro: 'KidStudio AI is an innovative EdTech startup pioneering generative artificial intelligence for early childhood education. We partner with schools and modern parents to supply adaptive visual-first animated learning workflows, unlocking safe creativity and cognitive development for future generations.',
      col1Title: 'Platform',
      col1Item1: 'Sandbox Lab',
      col1Item2: 'Lessons Library',
      col1Item3: 'Graphics Presets',
      col1Item4: 'Teacher Resources',
      col2Title: 'Safety & Contacts',
      col2Item1: 'COPPA Privacy Policy',
      col2Item2: 'Terms of Use',
      col2Item3: 'Child Safety standard',
      newsletterTitle: 'Get Helpful Learning Activities',
      newsletterPlaceholder: 'Enter parent or school email...',
      newsletterBtn: 'Subscribe',
      newsletterSuccess: 'Subscribed! We will send safe creative worksheets and guidelines to your inbox.',
      copyright: '© 2026 KidStudio AI. Designed with love for the safe development of future generations.',
      contactHeader: 'Contact Info',
    },
  };

  const current = texts[lang];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-bento-navy text-white/80 border-t border-bento-navy/10 font-sans mt-8 rounded-3xl" id="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Column 1 - Brand & Tagline & Startup Intro */}
          <div className="lg:col-span-4 space-y-5 text-left">
            <div className="flex items-center gap-2">
              <div className="relative p-2 bg-bento-teal rounded-2xl text-white shadow-md flex items-center justify-center">
                <Tv className="w-6 h-6" />
                <Sparkles className="absolute -top-1 -right-1 w-3.5 h-3.5 text-yellow-300 fill-yellow-300 animate-pulse" />
              </div>
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                KidStudio <span className="text-bento-teal">AI</span>
              </span>
            </div>
            
            {/* Startup Intro Description */}
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-normal">
              {current.intro}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <div className="flex items-center gap-1 text-xs text-bento-teal font-semibold bg-white/10 px-3 py-1.5 rounded-full w-fit">
                <Heart className="w-3.5 h-3.5 fill-bento-teal text-bento-teal animate-pulse" />
                <span>100% KidSafe Certified</span>
              </div>
            </div>

            {/* Social Media channels */}
            <div className="space-y-2 pt-4">
              <p className="text-xs font-bold text-white/80 tracking-wider uppercase">
                {lang === 'vi' ? 'Kết nối với chúng tôi' : 'Connect with us'}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://facebook.com/kidstudioai"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/15 border border-white/10 hover:border-bento-teal/30 rounded-xl text-xs font-semibold text-white/80 hover:text-white transition-all cursor-pointer"
                >
                  <Facebook className="w-3.5 h-3.5 text-blue-400" />
                  <span>Fanpage</span>
                </a>
                <a
                  href="https://youtube.com/kidstudioai"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/15 border border-white/10 hover:border-rose-400/30 rounded-xl text-xs font-semibold text-white/80 hover:text-white transition-all cursor-pointer"
                >
                  <Youtube className="w-3.5 h-3.5 text-red-500" />
                  <span>YouTube</span>
                </a>
                <a
                  href="https://tiktok.com/@kidstudioai"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/15 border border-white/10 hover:border-yellow-400/30 rounded-xl text-xs font-semibold text-white/80 hover:text-white transition-all cursor-pointer"
                >
                  <Video className="w-3.5 h-3.5 text-cyan-400" />
                  <span>TikTok</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 - Platform Links */}
          <div className="lg:col-span-2 text-left space-y-4">
            <h4 className="font-display text-sm font-bold text-white tracking-wider uppercase">
              {current.col1Title}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/60 font-medium">
              <li><a href="#demo-generator" className="hover:text-bento-teal transition-colors">{current.col1Item1}</a></li>
              <li><a href="#solution" className="hover:text-bento-teal transition-colors">{current.col1Item2}</a></li>
              <li><a href="#features" className="hover:text-bento-teal transition-colors">{current.col1Item3}</a></li>
              <li><a href="#who-is-it-for" className="hover:text-bento-teal transition-colors">{current.col1Item4}</a></li>
            </ul>
          </div>

          {/* Column 3 - Safety & Legal & Direct Contacts */}
          <div className="lg:col-span-3 text-left space-y-6">
            <div className="space-y-3">
              <h4 className="font-display text-sm font-bold text-white tracking-wider uppercase">
                {current.col2Title}
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white/60 font-medium">
                <li><span className="hover:text-bento-teal transition-colors cursor-pointer">{current.col2Item1}</span></li>
                <li><span className="hover:text-bento-teal transition-colors cursor-pointer">{current.col2Item2}</span></li>
                <li><span className="hover:text-bento-teal transition-colors cursor-pointer">{current.col2Item3}</span></li>
              </ul>
            </div>

            {/* Direct Contact information */}
            <div className="space-y-3 border-t border-white/5 pt-4">
              <h4 className="font-display text-xs font-bold text-white tracking-wider uppercase">
                {current.contactHeader}
              </h4>
              <ul className="space-y-2 text-xs text-white/60 font-medium font-sans">
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-bento-teal shrink-0" />
                  <a href="mailto:support@kidstudio.ai" className="hover:text-bento-teal transition-colors">support@kidstudio.ai</a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-bento-teal shrink-0" />
                  <span>+84 (0) 912 345 678</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-bento-teal shrink-0" />
                  <span>Hà Nội, Việt Nam</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4 - Newsletter */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="font-display text-sm font-bold text-white tracking-wider uppercase">
              {current.newsletterTitle}
            </h4>
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5">
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={current.newsletterPlaceholder}
                    className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl outline-none text-xs sm:text-sm text-white focus:border-bento-teal transition-all font-sans placeholder:text-white/40"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-bento-teal hover:bg-[#3dbbb0] text-bento-navy font-display text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 fill-white" />
                  {current.newsletterBtn}
                </button>
              </form>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 text-xs sm:text-sm font-medium leading-relaxed animate-in fade-in duration-300">
                🎉 {current.newsletterSuccess}
              </div>
            )}
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-xs text-white/40 font-medium">
          <p>{current.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
