import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Play, Pause, RotateCcw, Volume2, VolumeX, Check, AlertCircle, ArrowRight, ArrowLeft, Trophy, ListCollapse, MessageCircle, HelpCircle } from 'lucide-react';
import { VI_PRESETS, EN_PRESETS } from '../presets';
import { StoryPreset, AgeGroup, VoiceType, VisualStyle, Language } from '../types';

interface DemoGeneratorProps {
  lang: Language;
}

export default function DemoGenerator({ lang }: DemoGeneratorProps) {
  // Config state
  const presets = lang === 'vi' ? VI_PRESETS : EN_PRESETS;
  const [selectedPresetId, setSelectedPresetId] = useState<string>('rabbit');
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('6-8');
  const [voiceType, setVoiceType] = useState<VoiceType>('storytelling');
  const [visualStyle, setVisualStyle] = useState<VisualStyle>('chibi');

  // Generator engine state
  const [stage, setStage] = useState<'config' | 'generating' | 'playing' | 'quiz' | 'result'>('config');
  const [genStep, setGenStep] = useState<number>(0);
  const [activeStory, setActiveStory] = useState<StoryPreset>(presets[0]);

  // Player state
  const [currentSceneIdx, setCurrentSceneIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState<boolean | null>(null);

  // Audio & Speech Synthesis reference
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

  // Text content based on language
  const texts = {
    vi: {
      sectionTitle: 'Dùng thử miễn phí ứng dụng AI',
      sectionSubtitle: 'Chọn một chủ đề yêu thích hoặc gõ ý tưởng của riêng bạn. Trải nghiệm quy trình AI tạo video giáo dục tức thì!',
      tabPreset: 'Chủ đề có sẵn',
      tabCustom: 'Ý tưởng tự do',
      customPlaceholder: 'Ví dụ: Câu chuyện hạt mầm chăm chỉ, vì sao sao biển có 5 cánh...',
      labelAge: 'Độ tuổi của bé:',
      labelVoice: 'Giọng đọc AI:',
      labelStyle: 'Phong cách mỹ thuật:',
      btnGenerate: 'Bắt đầu tạo video AI',
      btnGenerating: 'Đang chuẩn bị...',
      btnBack: 'Quay lại cài đặt',
      btnNextScene: 'Cảnh tiếp theo',
      btnPrevScene: 'Cảnh trước đó',
      btnStartQuiz: 'Làm thử câu đố vui',
      quizTitle: 'Trắc nghiệm thông thái 🧠',
      btnSubmitQuiz: 'Kiểm tra kết quả',
      btnRetryQuiz: 'Chọn lại câu trả lời',
      btnReset: 'Tạo câu chuyện khác',
      generationSteps: [
        '📝 Đang cấu hình bài học theo độ tuổi {age}...',
        '✍️ AI đang lập dàn ý kịch bản sư phạm...',
        '🎨 Đang thiết kế nhân vật {style} & bối cảnh hoạt hình...',
        '🎙️ Đang lồng tiếng AI chất lượng cao...',
        '🎬 Đang render luồng video HD hoàn tất...'
      ],
      customGeneratingTitle: 'Sáng tạo của riêng bạn',
      voiceNorth: 'Giọng kể chuẩn Miền Bắc',
      voiceSouth: 'Giọng kể chuẩn Miền Nam',
      voiceStory: 'Giọng đọc cổ tích truyền cảm',
      styleChibi: 'Hoạt hình Chibi ngộ nghĩnh',
      styleAnimals: 'Động vật rừng xanh đáng yêu',
      styleAstronaut: 'Phi hành gia tinh nghịch',
    },
    en: {
      sectionTitle: 'Try Our Free AI Playground',
      sectionSubtitle: 'Choose a popular preset or type your own custom story prompt. Witness our AI compile educational video drafts instantly!',
      tabPreset: 'Preset Lessons',
      tabCustom: 'Custom Creative Idea',
      customPlaceholder: 'e.g., Story of a hardworking seed, why starfish have 5 legs...',
      labelAge: 'Child Age Group:',
      labelVoice: 'AI Voice Actor:',
      labelStyle: 'Cartoon Artwork Style:',
      btnGenerate: 'Generate AI Video Now',
      btnGenerating: 'Preparing Workspace...',
      btnBack: 'Back to Setup',
      btnNextScene: 'Next Scene',
      btnPrevScene: 'Previous Scene',
      btnStartQuiz: 'Take the Fun Quiz',
      quizTitle: 'Smart Kids Quiz 🧠',
      btnSubmitQuiz: 'Submit Answer',
      btnRetryQuiz: 'Try Again',
      btnReset: 'Create New Story',
      generationSteps: [
        '📝 Adapting educational flow for age {age}...',
        '✍️ AI drafting child-friendly script storyline...',
        '🎨 Modeling custom {style} graphics & stages...',
        '🎙️ Synthesizing safe slow audio narrative...',
        '🎬 Stitching final video output stream...'
      ],
      customGeneratingTitle: 'Your Custom Masterpiece',
      voiceNorth: 'Northern Accent Accent',
      voiceSouth: 'Southern Accent Accent',
      voiceStory: 'Cozy Magical Storyteller',
      styleChibi: 'Cute Chibi Characters',
      styleAnimals: 'Lovely Wildlife Forest',
      styleAstronaut: 'Playful Space Explorer',
    }
  };

  const currentTexts = texts[lang];

  // Helper sound effect using Web Audio API to elevate the feel!
  const playBeep = (freq: number = 523.25, type: OscillatorType = 'sine', duration: number = 0.15) => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Audio context might be restricted before user click
    }
  };

  // Run AI Simulation
  const handleStartGeneration = () => {
    playBeep(587.33, 'triangle', 0.2); // D note
    setStage('generating');
    setGenStep(0);

    // If custom, generate a story preset on-the-fly dynamically!
    let storyToUse: StoryPreset;
    if (isCustom && customPrompt.trim()) {
      const promptTitle = customPrompt.trim().substring(0, 30) + '...';
      storyToUse = {
        id: 'custom_story',
        title: customPrompt.trim().length > 25 ? customPrompt.trim().substring(0, 25) + '...' : customPrompt.trim(),
        icon: visualStyle === 'chibi' ? '👧' : visualStyle === 'cute-animals' ? '🦁' : '🚀',
        summary: lang === 'vi' ? 'Câu chuyện giáo dục thiết kế riêng cho bé.' : 'Personalized educational tale custom compiled.',
        scenes: [
          {
            text: lang === 'vi' 
              ? `Tại vương quốc mây ấm áp, có một bạn nhỏ rất tò mò về chủ đề "${customPrompt.trim()}". Bạn ấy quyết định lên đường tìm hiểu cùng người bạn đồng hành.` 
              : `In a cozy floating kingdom, a little explorer was curious about "${customPrompt.trim()}". They started a journey to seek answers.`,
            imagePrompt: `Cute ${visualStyle} character exploring the secrets of ${customPrompt.trim()} in pastel warm tones.`,
            animationType: 'float',
            characterPos: 'left-1/4 bottom-12',
            bgColor: 'bg-emerald-50/70 border-emerald-200'
          },
          {
            text: lang === 'vi' 
              ? `Đầu tiên, họ đi qua một thung lũng thông thái, nơi những bài học cuộc sống bổ ích nhất được truyền lại một cách vô cùng dễ hiểu.` 
              : `First, they crossed a valley of wisdom, where fundamental life lessons were explained in a very easy-to-understand way.`,
            imagePrompt: `Interactive elements glowing in warm colors, safe and eye-pleasing background.`,
            animationType: 'bounce',
            characterPos: 'left-1/2 bottom-12',
            bgColor: 'bg-amber-50/70 border-amber-200'
          },
          {
            text: lang === 'vi' 
              ? `Bằng cách đặt câu hỏi và thử nghiệm thông minh, họ đã khám phá ra bài học tuyệt vời nhất, đem lại niềm vui học tập sảng khoái.` 
              : `By asking questions and testing cleverly, they discovered the ultimate golden lesson, making studying extremely joyful!`,
            imagePrompt: `Joyful little character holding a star of knowledge, sparkling smiles.`,
            animationType: 'zoom',
            characterPos: 'right-1/4 bottom-12',
            bgColor: 'bg-sky-50/70 border-sky-200'
          }
        ],
        quiz: {
          question: lang === 'vi' ? 'Thông điệp ý nghĩa nhất rút ra từ câu chuyện trên là gì?' : 'What is the most positive key lesson from this story?',
          options: lang === 'vi' 
            ? ['Luôn luôn giữ sự tò mò, học hỏi chăm chỉ và hiền lành', 'Bỏ cuộc khi gặp bài toán khó', 'Chờ đợi người khác giải hộ bài tập', 'Chỉ lo chơi đùa không cần học bài']
            : ['Always stay curious, study hard, and be kind', 'Give up easily when facing problems', 'Wait for others to do all your homework', 'Only play games without studying'],
          correctIndex: 0,
          explanation: lang === 'vi' ? 'Đúng rồi! Trí tò mò khám phá thế giới một cách tích cực giúp chúng ta thông thái hơn mỗi ngày.' : 'Correct! Positive curiosity helps kids grow smarter and more empathetic every day.'
        }
      };
    } else {
      storyToUse = presets.find(p => p.id === selectedPresetId) || presets[0];
    }

    setActiveStory(storyToUse);

    // Progress timer tick simulation
    const interval = setInterval(() => {
      setGenStep(prev => {
        if (prev < 4) {
          playBeep(659.25 + prev * 50, 'sine', 0.1); // Escalating ticks
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            playBeep(880, 'sine', 0.35); // Success fanfare note
            setStage('playing');
            setCurrentSceneIdx(0);
            setIsPlaying(true);
          }, 600);
          return prev;
        }
      });
    }, 1100);
  };

  // Handle narration speech trigger
  const speakText = (text: string) => {
    if (!synthRef.current) return;
    synthRef.current.cancel(); // Stop any pending speech

    if (isMuted) return;

    utteranceRef.current = new SpeechSynthesisUtterance(text);
    utteranceRef.current.lang = lang === 'vi' ? 'vi-VN' : 'en-US';

    // Slow and cozy child-friendly rate
    utteranceRef.current.rate = 0.82;
    utteranceRef.current.pitch = 1.15; // Friendly slightly higher pitch

    // Set voice based on user configuration if available
    const availableVoices = synthRef.current.getVoices();
    if (lang === 'vi') {
      const viVoice = availableVoices.find(v => v.lang.startsWith('vi') || v.name.toLowerCase().includes('vietnam'));
      if (viVoice) {
        utteranceRef.current.voice = viVoice;
      }
    } else {
      const enVoice = availableVoices.find(v => v.lang.startsWith('en') && (v.name.includes('Kid') || v.name.includes('Natural')));
      if (enVoice) {
        utteranceRef.current.voice = enVoice;
      }
    }

    // End event listener to automatically move or pause
    utteranceRef.current.onend = () => {
      // Finished speaking this scene
    };

    synthRef.current.speak(utteranceRef.current);
  };

  // Playback control effects
  useEffect(() => {
    if (stage === 'playing' && isPlaying) {
      const currentText = activeStory.scenes[currentSceneIdx]?.text;
      if (currentText) {
        speakText(currentText);
      }
    } else {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    }
  }, [stage, currentSceneIdx, isPlaying, activeStory, isMuted]);

  // Clean up voice synthesis on unmount
  useEffect(() => {
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const handleNextScene = () => {
    playBeep(523.25, 'sine', 0.08);
    if (currentSceneIdx < activeStory.scenes.length - 1) {
      setCurrentSceneIdx(prev => prev + 1);
    } else {
      // Go to quiz!
      setStage('quiz');
      setIsPlaying(false);
      setSelectedAnswer(null);
      setQuizScore(null);
    }
  };

  const handlePrevScene = () => {
    playBeep(440, 'sine', 0.08);
    if (currentSceneIdx > 0) {
      setCurrentSceneIdx(prev => prev - 1);
    }
  };

  const handleRestart = () => {
    playBeep(349.23, 'sine', 0.1);
    setStage('config');
    setCurrentSceneIdx(0);
    setIsPlaying(false);
  };

  const handleSubmitQuiz = (idx: number) => {
    setSelectedAnswer(idx);
    const isCorrect = idx === activeStory.quiz.correctIndex;
    setQuizScore(isCorrect);
    if (isCorrect) {
      playBeep(1046.50, 'sine', 0.4); // C6 note - Success beep
    } else {
      playBeep(329.63, 'triangle', 0.35); // E4 note - Failure buzz
    }
  };

  // Get active scene info
  const activeScene = activeStory.scenes[currentSceneIdx] || activeStory.scenes[0];

  // Map visual presets and emoji for custom/scenic triggers
  const getStyleEmoji = () => {
    if (activeStory.id === 'rabbit') return '🐰';
    if (activeStory.id === 'clouds') return '☁️';
    if (activeStory.id === 'banhchung') return '🌾';

    switch (visualStyle) {
      case 'chibi': return '👧';
      case 'cute-animals': return '🦁';
      case 'astronaut': return '🚀';
      default: return '🐰';
    }
  };

  const getStyleThemeColor = () => {
    if (activeStory.id === 'rabbit') return 'from-emerald-300 to-teal-100';
    if (activeStory.id === 'clouds') return 'from-sky-300 to-blue-100';
    if (activeStory.id === 'banhchung') return 'from-amber-300 to-yellow-100';
    return 'from-rose-300 to-orange-100';
  };

  return (
    <section className="py-16 sm:py-24 bg-white border border-blue-50 rounded-3xl relative" id="demo-generator">
      {/* Visual background rings */}
      <div className="absolute top-10 left-10 w-44 h-44 rounded-full border-4 border-bento-teal/5 -z-10" />
      <div className="absolute bottom-20 right-10 w-64 h-64 rounded-full border-8 border-bento-teal/10 -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full uppercase tracking-wider">
            ⚡ {lang === 'vi' ? 'Phòng Lab Trải Nghiệm' : 'Interactive Sandbox'}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-bento-navy tracking-tight leading-none">
            {currentTexts.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-bento-navy/60 font-sans">
            {currentTexts.sectionSubtitle}
          </p>
        </div>

        {/* Outer Sandbox Dashboard box */}
        <div className="bg-white rounded-3xl border border-blue-100 shadow-sm overflow-hidden min-h-[500px] flex flex-col">
          {/* Header Panel Tabs */}
          {stage === 'config' && (
            <div className="border-b border-neutral-100 bg-bento-bg/30 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex bg-bento-bg/50 p-1.5 rounded-2xl border border-bento-navy/10 w-full sm:w-auto">
                <button
                  onClick={() => { setIsCustom(false); playBeep(); }}
                  className={`flex-1 sm:flex-none px-5 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 ${
                    !isCustom ? 'bg-white text-bento-teal shadow-sm' : 'text-bento-navy/60 hover:text-bento-navy'
                  }`}
                >
                  📖 {currentTexts.tabPreset}
                </button>
                <button
                  onClick={() => { setIsCustom(true); playBeep(); }}
                  className={`flex-1 sm:flex-none px-5 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 ${
                    isCustom ? 'bg-white text-bento-teal shadow-sm' : 'text-bento-navy/60 hover:text-bento-navy'
                  }`}
                >
                  💡 {currentTexts.tabCustom}
                </button>
              </div>

              {/* Age selection */}
              <div className="flex items-center gap-2.5">
                <span className="text-xs sm:text-sm font-bold text-bento-navy/60 font-display">{currentTexts.labelAge}</span>
                <div className="flex bg-bento-bg/50 p-1 rounded-xl border border-bento-navy/10">
                  {['3-5', '6-8', '9-10'].map((age) => (
                    <button
                      key={age}
                      onClick={() => { setAgeGroup(age as AgeGroup); playBeep(); }}
                      className={`px-3 py-1.5 text-xs font-extrabold rounded-lg transition-all ${
                        ageGroup === age ? 'bg-bento-teal text-white shadow-sm' : 'text-bento-navy/60 hover:text-bento-navy'
                      }`}
                    >
                      {age} {lang === 'vi' ? 'tuổi' : 'yrs'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Core Screen Area */}
          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center">
            {/* 1. CONFIGURATION VIEW */}
            {stage === 'config' && (
              <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
                {/* Custom text-input or Preset selector */}
                {!isCustom ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                    {presets.map((preset) => (
                      <button
                        key={preset.id}
                        onClick={() => { setSelectedPresetId(preset.id); playBeep(523.25, 'sine', 0.1); }}
                        className={`text-left p-5 sm:p-6 rounded-2xl border-2 transition-all duration-200 group relative ${
                          selectedPresetId === preset.id
                            ? 'border-bento-teal bg-bento-teal/5 shadow-sm'
                            : 'border-neutral-100 hover:border-bento-teal/30 hover:bg-neutral-50/50'
                        }`}
                      >
                        <span className="text-3xl sm:text-4xl block mb-3.5 filter drop-shadow">{preset.icon}</span>
                        <h4 className="font-display text-base sm:text-lg font-bold text-bento-navy group-hover:text-bento-teal transition-colors mb-1.5">
                          {preset.title}
                        </h4>
                        <p className="text-xs text-neutral-400 leading-relaxed font-sans">{preset.summary}</p>
                        {selectedPresetId === preset.id && (
                          <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-bento-teal text-white text-[10px] flex items-center justify-center font-bold">✓</span>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <label className="block text-xs sm:text-sm font-bold text-bento-navy/70 font-display">Gõ kịch bản hoặc chủ đề bạn muốn AI sáng tạo:</label>
                    <textarea
                      value={customPrompt}
                      onChange={(e) => setCustomPrompt(e.target.value)}
                      placeholder={currentTexts.customPlaceholder}
                      className="w-full h-28 p-4 rounded-2xl border border-bento-navy/10 focus:border-bento-teal outline-none text-sm font-sans transition-all resize-none shadow-inner"
                    />
                  </div>
                )}

                {/* Additional parameters (voice and visual character templates) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-neutral-100">
                  {/* Voice setting */}
                  <div className="space-y-3 text-left">
                    <label className="block text-xs sm:text-sm font-bold text-bento-navy/70 font-display">{currentTexts.labelVoice}</label>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        { id: 'storytelling', label: currentTexts.voiceStory, tag: '✨ Best' },
                        { id: 'north', label: currentTexts.voiceNorth, tag: 'HN' },
                        { id: 'south', label: currentTexts.voiceSouth, tag: 'SG' }
                      ].map(voice => (
                        <button
                          key={voice.id}
                          onClick={() => { setVoiceType(voice.id as VoiceType); playBeep(); }}
                          className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                            voiceType === voice.id ? 'border-bento-teal bg-bento-teal/5 text-bento-navy' : 'border-neutral-100 hover:bg-neutral-50 text-neutral-700'
                          }`}
                        >
                          <span className="text-xs font-semibold">🎙️ {voice.label}</span>
                          <span className="text-[10px] bg-bento-bg/60 text-bento-navy/70 px-2 py-0.5 rounded font-mono">{voice.tag}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Character visual setting */}
                  <div className="space-y-3 text-left">
                    <label className="block text-xs sm:text-sm font-bold text-bento-navy/70 font-display">{currentTexts.labelStyle}</label>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        { id: 'chibi', label: currentTexts.styleChibi, icon: '👧' },
                        { id: 'cute-animals', label: currentTexts.styleAnimals, icon: '🦁' },
                        { id: 'astronaut', label: currentTexts.styleAstronaut, icon: '🚀' }
                      ].map(style => (
                        <button
                          key={style.id}
                          onClick={() => { setVisualStyle(style.id as VisualStyle); playBeep(); }}
                          className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                            visualStyle === style.id ? 'border-bento-teal bg-bento-teal/5 text-bento-navy' : 'border-neutral-100 hover:bg-neutral-50 text-neutral-700'
                          }`}
                        >
                          <span className="text-xs font-semibold">{style.icon} {style.label}</span>
                          <span className="text-[10px] font-mono text-neutral-400">Pastel Vector</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Generate Button */}
                <div className="pt-4 flex justify-center">
                  <button
                    disabled={isCustom && !customPrompt.trim()}
                    onClick={handleStartGeneration}
                    className={`px-8 py-4 bg-bento-teal hover:bg-[#3dbbb0] text-white font-display text-base sm:text-lg font-bold rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                      isCustom && !customPrompt.trim() ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <Sparkles className="w-5 h-5 fill-white" />
                    {currentTexts.btnGenerate}
                  </button>
                </div>
              </div>
            )}

            {/* 2. SIMULATING GENERATION PROGRESS */}
            {stage === 'generating' && (
              <div className="py-12 flex flex-col items-center text-center space-y-8 max-w-md mx-auto animate-in fade-in duration-200">
                {/* Bouncing loading icon */}
                <div className="relative">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-bento-teal to-bento-navy animate-spin flex items-center justify-center shadow-md">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full flex items-center justify-center text-3xl">
                      🤖
                    </div>
                  </div>
                  <span className="absolute -top-1.5 -right-1.5 p-1.5 bg-yellow-400 rounded-full animate-bounce">✨</span>
                </div>

                {/* Progress Steps */}
                <div className="space-y-3.5 w-full text-left bg-bento-bg/40 p-6 rounded-2xl border border-blue-50">
                  {currentTexts.generationSteps.map((step, idx) => {
                    const parsedStep = step
                      .replace('{age}', ageGroup)
                      .replace('{style}', visualStyle === 'chibi' ? 'Chibi' : visualStyle === 'cute-animals' ? 'Cute Animal' : 'Astronaut');
                    return (
                      <div key={idx} className="flex items-center gap-3">
                        {genStep > idx ? (
                          <div className="w-5 h-5 rounded-full bg-emerald-500 text-white text-[10px] flex items-center justify-center font-bold">✓</div>
                        ) : genStep === idx ? (
                          <div className="w-5 h-5 rounded-full border-2 border-bento-teal border-t-transparent animate-spin" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border border-neutral-200 bg-white" />
                        )}
                        <span className={`text-xs sm:text-sm font-semibold ${
                          genStep > idx ? 'text-neutral-400 font-normal line-through' : genStep === idx ? 'text-bento-navy font-bold' : 'text-neutral-300'
                        }`}>
                          {parsedStep}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <p className="text-xs text-neutral-400 italic">
                  * {lang === 'vi' ? 'Công nghệ AI sinh học tổng hợp đang khởi tạo...' : 'Fusing advanced AI models to render asset vectors...'}
                </p>
              </div>
            )}

            {/* 3. STORY VIDEO PLAYER */}
            {stage === 'playing' && (
              <div className="space-y-6 animate-in zoom-in-95 duration-300">
                {/* Active Player Window */}
                <div className="relative overflow-hidden aspect-video rounded-3xl border border-neutral-100 bg-gradient-to-b from-sky-100/40 to-sky-50/20 flex flex-col justify-end p-4 sm:p-6 shadow-inner group">
                  {/* Visual animation canvas simulation */}
                  <div className={`absolute inset-0 flex items-center justify-center ${activeScene.bgColor} transition-all duration-500 border border-neutral-100 rounded-2xl m-2.5 overflow-hidden`}>
                    {/* Character avatar floating/bouncing */}
                    <div
                      className={`absolute select-none text-7xl sm:text-8xl filter drop-shadow-xl transition-all duration-700 ${
                        activeScene.animationType === 'float' ? 'animate-bounce duration-1000' :
                        activeScene.animationType === 'bounce' ? 'animate-pulse duration-500' :
                        activeScene.animationType === 'slide' ? 'hover:-translate-y-6 duration-300' :
                        'scale-110'
                      }`}
                    >
                      {getStyleEmoji()}
                    </div>

                    {/* Backdrops based on presets */}
                    <div className="absolute top-4 left-6 text-xl opacity-30">🌲</div>
                    <div className="absolute bottom-6 right-6 text-xl opacity-30">🏠</div>
                    <div className="absolute top-8 right-12 text-2xl opacity-20">☁️</div>

                    {/* Floating sparkling stars */}
                    <span className="absolute top-1/3 left-1/4 text-xs animate-ping">✨</span>
                    <span className="absolute top-2/3 right-1/4 text-xs animate-ping">🌟</span>
                  </div>

                  {/* Top Bar - Controls & Title */}
                  <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
                    <div className="bg-bento-navy/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wide flex items-center gap-1.5 shadow-sm">
                      <span className="w-2.5 h-2.5 rounded-full bg-bento-teal animate-pulse" />
                      {activeStory.title}
                    </div>

                    {/* Mute toggle button */}
                    <button
                      onClick={() => { setIsMuted(!isMuted); playBeep(); }}
                      className="p-2 bg-white text-bento-navy hover:bg-neutral-100 rounded-full shadow-sm transition-all border border-blue-50"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-bento-teal" />}
                    </button>
                  </div>

                  {/* Narration subtitle text card overlay */}
                  <div className="relative z-10 bg-bento-navy/90 backdrop-blur-md rounded-2xl p-4 border border-bento-navy/10 text-center max-w-xl mx-auto shadow-md">
                    <p className="text-xs sm:text-base text-white font-semibold leading-relaxed">
                      {activeScene.text}
                    </p>
                  </div>
                </div>

                {/* Sub-player Progress bar and Controls */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-bento-bg/30 p-4 rounded-2xl border border-blue-50">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-10 h-10 rounded-full bg-bento-teal hover:bg-[#3dbbb0] text-white flex items-center justify-center shadow transition-all transform hover:scale-105"
                    >
                      {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white pl-0.5" />}
                    </button>

                    <button
                      onClick={() => {
                        setCurrentSceneIdx(0);
                        setIsPlaying(true);
                        playBeep();
                      }}
                      className="p-2.5 bg-white text-bento-navy/60 hover:text-bento-navy hover:bg-bento-bg/50 rounded-xl transition-all border border-blue-50"
                      title="Replay Story"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>

                    <div className="text-xs font-bold text-bento-navy/60 font-sans">
                      {lang === 'vi' ? 'Cảnh' : 'Scene'} {currentSceneIdx + 1} / {activeStory.scenes.length}
                    </div>
                  </div>

                  {/* Playback timeline slider bar */}
                  <div className="flex-1 w-full max-w-xs mx-auto sm:mx-0 h-2 bg-bento-navy/10 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${((currentSceneIdx + 1) / activeStory.scenes.length) * 100}%` }}
                      className="h-full bg-bento-teal transition-all duration-300 rounded-full"
                    />
                  </div>

                  {/* Prev / Next controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrevScene}
                      disabled={currentSceneIdx === 0}
                      className="px-3.5 py-2 bg-white border border-neutral-200 text-bento-navy rounded-xl font-bold text-xs disabled:opacity-40 hover:bg-neutral-50 flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      {currentTexts.btnPrevScene}
                    </button>
                    <button
                      onClick={handleNextScene}
                      className="px-4 py-2 bg-bento-teal hover:bg-[#3dbbb0] text-white rounded-xl font-bold text-xs flex items-center gap-1 shadow-sm cursor-pointer"
                    >
                      {currentSceneIdx === activeStory.scenes.length - 1 ? currentTexts.btnStartQuiz : currentTexts.btnNextScene}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Back button */}
                <div className="flex justify-start">
                  <button
                    onClick={handleRestart}
                    className="text-xs text-neutral-400 hover:text-neutral-600 font-sans font-semibold underline flex items-center gap-1"
                  >
                    ← {currentTexts.btnBack}
                  </button>
                </div>
              </div>
            )}

            {/* 4. ACTIVE QUIZ PLAYBACK */}
            {stage === 'quiz' && (
              <div className="space-y-6 sm:space-y-8 animate-in zoom-in-95 duration-200 text-center">
                <div className="max-w-xl mx-auto space-y-4">
                  <div className="w-16 h-16 bg-bento-bg rounded-full flex items-center justify-center text-3xl mx-auto mb-2 animate-bounce border border-blue-50">
                    🧠
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-black text-bento-navy">
                    {currentTexts.quizTitle}
                  </h3>
                  <p className="text-base font-bold text-bento-navy bg-bento-bg/30 border border-blue-50 rounded-2xl py-4 px-6">
                    {activeStory.quiz.question}
                  </p>
                </div>

                {/* Multiple choices options */}
                <div className="grid grid-cols-1 gap-3 max-w-xl mx-auto">
                  {activeStory.quiz.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSubmitQuiz(idx)}
                      disabled={quizScore !== null}
                      className={`p-4 rounded-xl border-2 text-left font-sans text-sm sm:text-base font-semibold transition-all relative cursor-pointer ${
                        selectedAnswer === idx
                          ? quizScore === true
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                            : 'border-red-500 bg-red-50 text-red-800'
                          : quizScore !== null && idx === activeStory.quiz.correctIndex
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800 animate-pulse'
                          : 'border-neutral-100 hover:border-bento-teal/40 hover:bg-neutral-50/50'
                      }`}
                    >
                      <div className="flex items-center gap-3 pr-6">
                        <span className="w-6 h-6 rounded-full bg-neutral-100 text-neutral-500 text-xs flex items-center justify-center font-bold font-mono">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{option}</span>
                      </div>

                      {/* Icon overlay result badges */}
                      {selectedAnswer === idx && (
                        <span className="absolute top-1/2 -translate-y-1/2 right-4">
                          {quizScore === true ? (
                            <Check className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <AlertCircle className="w-5 h-5 text-red-600" />
                          )}
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Feedback with explanations */}
                {quizScore !== null && (
                  <div className="max-w-xl mx-auto animate-in slide-in-from-top-4 duration-300">
                    <div className={`p-5 rounded-2xl border text-left space-y-2 ${
                      quizScore === true
                        ? 'bg-emerald-50/50 border-emerald-100 text-emerald-800'
                        : 'bg-red-50/50 border-red-100 text-red-800'
                    }`}>
                      <h4 className="font-display font-bold text-sm sm:text-base flex items-center gap-2">
                        {quizScore === true ? '🎉 Tuyệt vời quá!' : '😢 Gần chính xác rồi!'}
                      </h4>
                      <p className="text-xs sm:text-sm font-sans leading-relaxed">
                        {activeStory.quiz.explanation}
                      </p>
                    </div>

                    <div className="mt-6 flex justify-center gap-4">
                      {quizScore === false && (
                        <button
                          onClick={() => { setSelectedAnswer(null); setQuizScore(null); playBeep(); }}
                          className="px-5 py-2.5 bg-neutral-800 text-white font-bold rounded-xl text-xs hover:bg-neutral-700 flex items-center gap-1"
                        >
                          {currentTexts.btnRetryQuiz}
                        </button>
                      )}
                      <button
                        onClick={handleRestart}
                        className="px-6 py-2.5 bg-bento-teal hover:bg-[#3dbbb0] text-white font-display font-bold rounded-xl text-sm shadow-sm flex items-center gap-1.5 cursor-pointer"
                      >
                        <Trophy className="w-4 h-4 fill-white" />
                        {currentTexts.btnReset}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer Notice */}
          <div className="border-t border-bento-navy/10 bg-bento-bg px-6 py-3.5 flex items-center justify-between text-[11px] text-bento-navy/50 font-sans">
            <span>⚙️ Configured for Age: {ageGroup} Group</span>
            <span>✨ Powered by Generative Video NLP</span>
          </div>
        </div>
      </div>
    </section>
  );
}
