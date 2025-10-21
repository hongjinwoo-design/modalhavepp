
export interface UsageItem {
  modal: string;
  meaning: string;
  description: string;
  example: string;
}

export interface QuizQuestion {
  id: number;
  type: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface CompositionQuestion {
  id: number;
  korean: string;
  english: string;
  keywords: string[];
}
