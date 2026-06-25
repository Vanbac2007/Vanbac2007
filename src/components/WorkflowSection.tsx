import { useState } from 'react';
import { Sparkles, FileText, Mic, Image, Video, Globe, GraduationCap, ChevronRight, Check } from 'lucide-react';
import { Language } from '../types';

interface WorkflowSectionProps {
  lang: Language;
}

export default function WorkflowSection({ lang }: WorkflowSectionProps) {
  const [activeWorkflowStep, setActiveWorkflowStep] = useState<number>(0);

  const workflowSteps = {
    vi: [
      {
        id: 0,
        title: '1. Nhập Kịch Bản (Text)',
        desc: 'Nhập nội dung bài học, AI tự động lọc từ ngữ nhạy cảm (Safe-Filter) và tối ưu hóa từ vựng phù hợp sư phạm.',
        icon: FileText,
        badge: 'Hỗ trợ 20+ chủ đề',
        color: 'from-amber-500/20 to-yellow-500/10 border-amber-200 text-amber-700',
      },
      {
        id: 1,
        title: '2. Tạo Giọng Đọc (Voice)',
        desc: 'AI chuyển văn bản thành giọng đọc truyền cảm xúc, đúng chuẩn phát âm, có đầy đủ các tông giọng phù hợp lứa tuổi.',
        icon: Mic,
        badge: 'Đa vùng miền & quốc gia',
        color: 'from-sky-500/20 to-blue-500/10 border-sky-200 text-sky-700',
      },
      {
        id: 2,
        title: '3. Vẽ Nhân Vật (Image)',
        desc: 'Tự động thiết kế nhân vật hoạt hình pastel ngộ nghĩnh, bối cảnh rực rỡ sắc màu kích thích não bộ phát triển.',
        icon: Image,
        badge: 'Vector an toàn 100%',
        color: 'from-emerald-500/20 to-teal-500/10 border-emerald-200 text-emerald-700',
      },
      {
        id: 3,
        title: '4. Kết Xuất Video (Video)',
        desc: 'Ghép nối âm thanh, hình ảnh và tạo hiệu ứng chuyển động mượt mà thành video bài học sẵn sàng trình chiếu.',
        icon: Video,
        badge: 'Chất lượng Full HD',
        color: 'from-rose-500/20 to-pink-500/10 border-rose-200 text-rose-700',
      },
    ],
    en: [
      {
        id: 0,
        title: '1. Input Lesson (Text)',
        desc: 'Enter your lesson topics. AI automatically filters sensitive words and refines the text to match educational goals.',
        icon: FileText,
        badge: '20+ topics supported',
        color: 'from-amber-500/20 to-yellow-500/10 border-amber-200 text-amber-700',
      },
      {
        id: 1,
        title: '2. Generate Narrative (Voice)',
        desc: 'Transforms text into a warm, clear, and emotional child-friendly voiceover with proper phonetic pacing.',
        icon: Mic,
        badge: 'Multi-accent standard',
        color: 'from-sky-500/20 to-blue-500/10 border-sky-200 text-sky-700',
      },
      {
        id: 2,
        title: '3. Build Graphics (Image)',
        desc: 'Automatically drafts clean vector-art cartoon scenes and adorable friendly characters that catch eyes.',
        icon: Image,
        badge: '100% friendly graphics',
        color: 'from-emerald-500/20 to-teal-500/10 border-emerald-200 text-emerald-700',
      },
      {
        id: 3,
        title: '4. Render Episode (Video)',
        desc: 'Fuses visuals, subtitles, and voices into a highly interactive, animated education lesson video instantly.',
        icon: Video,
        badge: 'Full HD export',
        color: 'from-rose-500/20 to-pink-500/10 border-rose-200 text-rose-700',
      },
    ],
  };

  const personalizationData = {
    vi: {
      title: 'Cá Nhân Hóa Toàn Diện Cho Bé',
      subtitle: 'Tự động tinh chỉnh nội dung theo đúng tâm lý lứa tuổi và bản sắc văn hóa từng quốc gia.',
      ageLabel: 'Theo Độ Tuổi',
      countryLabel: 'Theo Quốc Gia & Ngôn Ngữ',
      ages: [
        {
          range: '3-5 tuổi (Nhận biết)',
          desc: 'Sử dụng từ vựng siêu đơn giản, hình ảnh động vật dễ thương, giọng kể ấm áp và nhịp điệu chậm để phát triển giác quan tối ưu.',
          features: ['Nhận diện màu sắc', 'Từ vựng đồ vật cơ bản', 'Truyện ngụ ngôn ngắn'],
        },
        {
          range: '6-8 tuổi (Khám phá)',
          desc: 'Kết hợp cốt truyện kịch tính nhẹ nhàng, lồng ghép câu hỏi đố vui tư duy, kết nối toán học trực quan và từ vựng song ngữ Anh - Việt.',
          features: ['Toán tư duy hình ảnh', 'Tiếng Anh giao tiếp', 'Khoa học quanh ta'],
        },
        {
          range: '9-10 tuổi (Tư duy sâu)',
          desc: 'Giải thích cơ chế khoa học, rèn luyện kỹ năng mềm tự bảo vệ bản thân, áp dụng tông giọng nghiêm túc tinh nghịch lôi cuốn.',
          features: ['Vũ trụ & Trái Đất', 'Kỹ năng thoát hiểm an toàn', 'Địa lý kỳ thú'],
        },
      ],
      countries: [
        {
          region: 'Bản sắc Việt Nam',
          desc: 'Hỗ trợ giọng kể chuẩn miền Bắc/Trung/Nam. Bối cảnh tranh vẽ làng quê, danh lam thắng cảnh Việt Nam, ngày Tết cổ truyền chân thực.',
          flag: '🇻🇳',
        },
        {
          region: 'Tiêu chuẩn Toàn Cầu (Mỹ / Anh / Nhật...)',
          desc: 'Tự động dịch thuật và tối ưu văn phong tự nhiên theo hệ thống giáo trình quốc tế Common Core (Mỹ) hoặc văn hóa anime Nhật Bản.',
          flag: '🌐',
        },
      ],
    },
    en: {
      title: 'Full Personalization Settings',
      subtitle: 'Automatically adapts pedagogical content to match specific ages and regional cultural contexts.',
      ageLabel: 'Adaptive by Age Group',
      countryLabel: 'Country & Language Localization',
      ages: [
        {
          range: 'Ages 3-5 (Sensory)',
          desc: 'Utilizes simple nouns, high-contrast adorable animal graphics, extremely gentle audio narration, and slower pacing.',
          features: ['Color & shape recognition', 'Basic sensory nouns', 'Short nursery fables'],
        },
        {
          range: 'Ages 6-8 (Discovery)',
          desc: 'Combines dynamic cartoon scenarios, integrated math exercises, basic logic riddles, and bilingual language structures.',
          features: ['Visual active math', 'Bilingual phonics starter', 'Everyday nature trivia'],
        },
        {
          range: 'Ages 9-10 (Deep Thinking)',
          desc: 'Expounds on complex science concepts, introduces life safety skills, using structured storytelling with rich vocabulary.',
          features: ['Space & Earth sciences', 'Critical survival scenarios', 'Cultural travel logs'],
        },
      ],
      countries: [
        {
          region: 'Local Vietnamese Culture',
          desc: 'Accurate regional voiceover options. Background scenery resembles Vietnamese primary schools, traditional festivals, and landmarks.',
          flag: '🇻🇳',
        },
        {
          region: 'Global Curriculum Standards',
          desc: 'Multilingual automatic translation adhering to Western Common Core or friendly Japanese vector storytelling formats.',
          flag: '🌐',
        },
      ],
    },
  };

  const currentWorkflow = workflowSteps[lang];
  const currentPersonalization = personalizationData[lang];

  return (
    <div className="flex flex-col gap-4 sm:gap-6" id="personalization">
      {/* 1. Workflow Section (Bento box style) */}
      <section className="bg-white border border-blue-50 rounded-3xl p-6 sm:p-10 relative overflow-hidden" id="workflow-diagram">
        <div className="absolute top-0 right-0 w-32 h-32 bg-bento-teal/5 rounded-full blur-2xl pointer-events-none" />
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <span className="bg-bento-teal/10 text-bento-teal text-[11px] uppercase font-black tracking-widest py-1.5 px-3.5 rounded-full inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 fill-bento-teal text-bento-teal" />
            AI Pipeline Studio
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-black text-bento-navy leading-tight">
            {lang === 'vi' ? 'Quy Trình Tạo Video Tự Động' : 'Automated AI Video Workflow'}
          </h2>
          <p className="text-sm sm:text-base text-bento-navy/60 font-sans">
            {lang === 'vi' 
              ? 'Khám phá chuỗi xử lý khép kín biến ý tưởng khô khan thành những thước phim hoạt hình sống động kích thích thị giác.'
              : 'Explore the highly secure production pipeline that turns plain texts into engaging interactive animated tutorials.'}
          </p>
        </div>

        {/* Visual Pipeline Block */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative z-10">
          {currentWorkflow.map((step, idx) => {
            const IconComponent = step.icon;
            const isActive = activeWorkflowStep === idx;
            return (
              <div
                key={step.id}
                onMouseEnter={() => setActiveWorkflowStep(idx)}
                onClick={() => setActiveWorkflowStep(idx)}
                className={`relative group bg-bento-bg/25 border-2 rounded-2xl p-5 sm:p-6 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isActive 
                    ? 'border-bento-teal bg-white shadow-sm ring-1 ring-bento-teal/20 scale-[1.02]' 
                    : 'border-transparent hover:border-bento-teal/30 hover:bg-white/40'
                }`}
              >
                {/* Step indicator */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-tr ${step.color} border shadow-inner`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-bento-navy/5 text-bento-navy/60 px-2 py-0.5 rounded-full">
                    Step 0{idx + 1}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-2 text-left">
                  <h3 className="font-display text-sm sm:text-base font-bold text-bento-navy group-hover:text-bento-teal transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs text-bento-navy/70 leading-relaxed font-sans">
                    {step.desc}
                  </p>
                </div>

                {/* Badge Bottom */}
                <div className="pt-4 mt-4 border-t border-bento-navy/5 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-bento-navy/50">{step.badge}</span>
                  <ChevronRight className={`w-4 h-4 text-bento-teal transition-transform duration-300 ${isActive ? 'translate-x-1' : 'opacity-0'}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive workflow preview console */}
        <div className="mt-8 bg-bento-bg/30 border border-blue-50 rounded-2xl p-4 sm:p-6 text-left">
          <div className="flex items-center justify-between pb-3 border-b border-bento-navy/10 mb-4">
            <span className="text-xs font-bold text-bento-navy flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-bento-teal animate-ping" />
              {lang === 'vi' ? 'Mô phỏng quy trình hoạt động' : 'Real-time pipeline simulator'}
            </span>
            <span className="text-[10px] font-mono text-bento-navy/50">
              Pipeline Status: Stable
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4 border border-blue-50 shadow-inner flex flex-col justify-between">
              <div>
                <p className="text-[10px] uppercase font-black text-bento-teal tracking-widest mb-1">
                  Active Pipeline Node
                </p>
                <h4 className="font-display text-base font-bold text-bento-navy">
                  {currentWorkflow[activeWorkflowStep].title}
                </h4>
                <p className="text-xs text-bento-navy/60 mt-1">
                  {lang === 'vi' 
                    ? 'Nhấp chuột vào từng thẻ bước ở trên để mô phỏng trạng thái kết xuất đồ họa.'
                    : 'Hover or tap steps above to inspect specific backend processes.'}
                </p>
              </div>

              <div className="mt-4 p-2.5 bg-bento-bg/50 rounded-lg border border-blue-50 font-mono text-[10px] text-bento-navy/80 space-y-1">
                <div>&gt;_ INIT NODE_{activeWorkflowStep}... SUCCESS</div>
                <div>&gt;_ ALLOCATING MEMORY: 256MB... SUCCESS</div>
                <div>&gt;_ PARSING EDUCATION_DICTIONARY_V2... DONE</div>
              </div>
            </div>

            <div className="relative aspect-video rounded-xl bg-bento-navy text-white p-4 overflow-hidden flex flex-col justify-between">
              {/* Decorative grid */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
              
              <div className="flex items-center justify-between text-[10px] text-white/60 relative z-10">
                <span>PREVIEW CONSOLE</span>
                <span className="px-1.5 py-0.5 bg-bento-teal/20 text-bento-teal rounded font-bold">Node {activeWorkflowStep}</span>
              </div>

              {/* Dynamic simulated graphic based on selected step */}
              <div className="my-auto text-center relative z-10 flex flex-col items-center justify-center">
                {activeWorkflowStep === 0 && (
                  <div className="space-y-2">
                    <div className="text-4xl animate-pulse">📝</div>
                    <p className="text-xs font-bold text-bento-teal">"Con thỏ học đếm số từ 1 đến 10..."</p>
                    <p className="text-[10px] text-white/50">NLP semantic structuring active</p>
                  </div>
                )}
                {activeWorkflowStep === 1 && (
                  <div className="space-y-2">
                    <div className="text-4xl animate-bounce">🎙️</div>
                    <p className="text-xs font-bold text-bento-teal">Audio: Giọng đọc trẻ thơ (Storytelling)</p>
                    <p className="text-[10px] text-white/50">Pitch, rate & phoneme syncing...</p>
                  </div>
                )}
                {activeWorkflowStep === 2 && (
                  <div className="space-y-2">
                    <div className="text-4xl">🎨</div>
                    <p className="text-xs font-bold text-bento-teal">Chibi Bunny Illustration Vector</p>
                    <p className="text-[10px] text-white/50">100% kid-safe pastel palette assets</p>
                  </div>
                )}
                {activeWorkflowStep === 3 && (
                  <div className="space-y-2">
                    <div className="text-4xl animate-spin duration-[6000ms]">⚙️</div>
                    <p className="text-xs font-bold text-bento-teal">Compiling active video layer...</p>
                    <p className="text-[10px] text-white/50">Exporting H.264 1080p @60fps</p>
                  </div>
                )}
              </div>

              <div className="text-[9px] text-white/40 text-right relative z-10">
                © KidStudio AI Cloud Engine
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Personalization Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
        {/* Left Bento: Age Personalization */}
        <div className="lg:col-span-8 bg-white border border-blue-50 rounded-3xl p-6 sm:p-8 flex flex-col justify-between text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-sky-100/30 rounded-full blur-xl pointer-events-none" />
          
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-100 text-sky-800 text-xs font-bold rounded-full">
              <GraduationCap className="w-4 h-4" />
              {currentPersonalization.ageLabel}
            </div>
            
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-black text-bento-navy">
                {lang === 'vi' ? 'Nội Dung Tương Thích Theo Độ Tuổi' : 'Pedagogically Optimized for Ages'}
              </h3>
              <p className="text-xs sm:text-sm text-bento-navy/60 font-sans mt-1">
                {lang === 'vi' 
                  ? 'Trí tuệ nhân tạo tự động chuyển đổi cấu trúc ngữ pháp và tốc độ kể chuyện thích ứng với từng nấc thang phát triển của bé.'
                  : 'AI adjusts language structural complexity and narrator vocal pace seamlessly according to specific developmental ranges.'}
              </p>
            </div>

            {/* Age Tiers grids */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              {currentPersonalization.ages.map((age, i) => (
                <div key={i} className="bg-bento-bg/30 border border-blue-50 rounded-2xl p-4 hover:border-bento-teal/30 hover:bg-white transition-all duration-200 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h4 className="font-display text-sm font-bold text-bento-navy">
                      {age.range}
                    </h4>
                    <p className="text-[11px] text-bento-navy/70 leading-relaxed font-sans">
                      {age.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-bento-navy/5 space-y-1.5">
                    {age.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-bento-teal shrink-0" />
                        <span className="text-[10px] font-semibold text-bento-navy/80">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Bento: Country / Regional Personalization */}
        <div className="lg:col-span-4 bg-white border border-blue-50 rounded-3xl p-6 sm:p-8 flex flex-col justify-between text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-100/30 rounded-full blur-xl pointer-events-none" />

          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full">
              <Globe className="w-4 h-4" />
              {currentPersonalization.countryLabel}
            </div>

            <div>
              <h3 className="font-display text-xl font-black text-bento-navy">
                {lang === 'vi' ? 'Địa Phương Hóa & Quốc Gia' : 'Regional & Localization Setting'}
              </h3>
              <p className="text-xs text-bento-navy/60 font-sans mt-1">
                {lang === 'vi'
                  ? 'Thay đổi ngôn ngữ và tối ưu hóa bối cảnh mỹ thuật, văn hóa phù hợp của từng vùng miền.'
                  : 'Translates languages and aligns background culture assets according to child customs.'}
              </p>
            </div>

            {/* Regional lists */}
            <div className="space-y-3.5 pt-2">
              {currentPersonalization.countries.map((country, i) => (
                <div key={i} className="bg-bento-bg/30 border border-blue-50 rounded-2xl p-4 flex gap-3 hover:border-bento-teal/30 hover:bg-white transition-all duration-200 text-left">
                  <span className="text-3xl select-none filter drop-shadow">{country.flag}</span>
                  <div className="space-y-1">
                    <h4 className="font-display text-xs font-bold text-bento-navy">
                      {country.region}
                    </h4>
                    <p className="text-[10px] text-bento-navy/70 leading-normal font-sans">
                      {country.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
