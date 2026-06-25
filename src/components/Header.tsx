import React, { useState } from 'react';
import { Sparkles, Globe, Tv, Menu, X } from 'lucide-react';
import { Language } from '../types';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  onScrollToDemo: () => void;
}

export default function Header({ lang, setLang, onScrollToDemo }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const texts = {
    vi: {
      problem: 'Nỗi Lo',
      solution: 'Giải Pháp',
      features: 'Tính Năng',
      who: 'Đối Tượng',
      tech: 'Công Nghệ',
      cta: 'Dùng thử miễn phí',
    },
    en: {
      problem: 'Concerns',
      solution: 'Solution',
      features: 'Features',
      who: 'Audience',
      tech: 'Technology',
      cta: 'Try Free',
    },
  };

  const menuItems = [
    { label: texts[lang].problem, href: '#problem' },
    { label: texts[lang].solution, href: '#solution' },
    { label: texts[lang].features, href: '#features' },
    { label: texts[lang].who, href: '#who-is-it-for' },
    { label: texts[lang].tech, href: '#technology' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-2 z-50 bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl shadow-sm transition-all duration-300 max-w-7xl mx-auto w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20" id="header-container">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative p-2 bg-bento-teal/10 rounded-2xl text-bento-teal flex items-center justify-center">
              <Tv className="w-6 h-6 sm:w-7 sm:h-7" />
              <Sparkles className="absolute -top-1 -right-1 w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
            </div>
            <div>
              <span className="font-display text-lg sm:text-2xl font-bold tracking-tight text-bento-navy">
                KidStudio <span className="text-bento-teal">AI</span>
              </span>
              <p className="text-[10px] sm:text-xs text-bento-navy/60 font-sans tracking-wide">AI Video Education</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm font-semibold text-bento-navy/80 hover:text-bento-teal transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Selector */}
            <div className="flex items-center gap-1.5 bg-bento-bg/50 border border-bento-navy/10 rounded-full p-1">
              <button
                onClick={() => setLang('vi')}
                className={`px-3 py-1 text-xs font-bold rounded-full transition-all duration-200 ${
                  lang === 'vi'
                    ? 'bg-bento-teal text-white shadow-sm'
                    : 'text-bento-navy/70 hover:bg-white/50'
                }`}
              >
                Tiếng Việt
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1 text-xs font-bold rounded-full transition-all duration-200 ${
                  lang === 'en'
                    ? 'bg-bento-teal text-white shadow-sm'
                    : 'text-bento-navy/70 hover:bg-white/50'
                }`}
              >
                English
              </button>
            </div>

            {/* CTA */}
            <button
              onClick={onScrollToDemo}
              className="px-5 py-2.5 bg-bento-teal hover:bg-[#3dbbb0] text-white font-display text-sm font-bold rounded-xl shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 fill-white" />
              {texts[lang].cta}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Quick Lang Switch */}
            <button
              onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
              className="p-1.5 bg-white/60 hover:bg-white text-bento-navy rounded-lg border border-bento-navy/10 flex items-center gap-1 text-xs font-bold"
            >
              <Globe className="w-4 h-4 text-bento-teal" />
              {lang === 'vi' ? 'EN' : 'VI'}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 bg-white/60 hover:bg-white text-bento-navy rounded-xl border border-bento-navy/10 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-bento-navy/10 px-4 py-4 space-y-4 rounded-b-2xl">
          <div className="flex flex-col gap-2">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-3 py-2 text-base font-bold text-bento-navy/80 hover:text-bento-teal hover:bg-bento-bg/50 rounded-xl transition-all"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-bento-navy/10 flex flex-col gap-3">
            {/* Mobile Lang switch */}
            <div className="flex items-center justify-between bg-bento-bg p-2 rounded-xl border border-bento-navy/10">
              <span className="text-xs text-bento-navy/60 font-sans font-medium">Ngôn ngữ / Language:</span>
              <div className="flex gap-1">
                <button
                  onClick={() => { setLang('vi'); setIsMobileMenuOpen(false); }}
                  className={`px-3 py-1 text-xs font-bold rounded-lg ${lang === 'vi' ? 'bg-bento-teal text-white' : 'text-bento-navy/60'}`}
                >
                  VI
                </button>
                <button
                  onClick={() => { setLang('en'); setIsMobileMenuOpen(false); }}
                  className={`px-3 py-1 text-xs font-bold rounded-lg ${lang === 'en' ? 'bg-bento-teal text-white' : 'text-bento-navy/60'}`}
                >
                  EN
                </button>
              </div>
            </div>

            {/* Mobile CTA */}
            <button
              onClick={() => { setIsMobileMenuOpen(false); onScrollToDemo(); }}
              className="w-full py-3 bg-bento-teal hover:bg-[#3dbbb0] text-white text-center font-display font-bold rounded-xl shadow-sm flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 fill-white" />
              {texts[lang].cta}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
