
export interface FrameworkTrait {
  name: string;
  description: string;
}

export interface FrameworkCategory {
  title: string;
  description: string;
  traits: FrameworkTrait[];
  color: string;
}

export interface EvaluationFramework {
  [key: string]: FrameworkCategory;
}

export interface InterviewQuestion {
  category: string;
  question: string;
  cv_context: string;
}

export interface TechnicalQuestion {
  question: string;
  answer: string;
}

export interface CodingChallenge {
  title: string;
  description: string;
}

export interface GeneratedQuestions {
  backendQuestions: InterviewQuestion[];
  frontendQuestions: InterviewQuestion[];
  technicalQuestions: TechnicalQuestion[];
  codingChallenges: CodingChallenge[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}