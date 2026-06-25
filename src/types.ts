export interface StoryPreset {
  id: string;
  title: string;
  icon: string;
  summary: string;
  scenes: {
    text: string;
    imagePrompt: string;
    animationType: 'float' | 'bounce' | 'slide' | 'zoom';
    characterPos: string;
    bgColor: string;
  }[];
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export type AgeGroup = '3-5' | '6-8' | '9-10';
export type VoiceType = 'north' | 'south' | 'storytelling';
export type VisualStyle = 'chibi' | 'cute-animals' | 'astronaut';
export type Language = 'vi' | 'en';
