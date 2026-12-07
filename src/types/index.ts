import { LearningStage } from '../constants/stages';

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  stage: LearningStage;
  avatar: string;
  stars: number;
  coins: number;
  diamonds: number;
  streak: number;
  lastPlayed: string;
  createdAt: string;
  totalQuestionsAnswered: number;
  correctAnswers: number;
  badges: string[];
  unlockedCharacters: string[];
  progress: Record<string, TopicProgress>;
}

export interface TopicProgress {
  topicId: string;
  completed: number;
  total: number;
  highScore: number;
  lastPlayed: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  mastery: number; // 0-100
}

export interface GameResult {
  score: number;
  total: number;
  starsEarned: number;
  coinsEarned: number;
  timeSpent: number;
  correctStreak: number;
}

export interface Question {
  id: string;
  type: string;
  question: string;
  options?: (string | number)[];
  correctAnswer: string | number;
  explanation?: string;
  image?: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  audioText?: string;
}

export type GameType =
  | 'number-hunter'
  | 'fruit-addition'
  | 'take-away'
  | 'multiplication-race'
  | 'sharing'
  | 'shape-explorer'
  | 'number-puzzle'
  | 'missing-number'
  | 'colour-count'
  | 'treasure-hunt'
  | 'shopping'
  | 'time-challenge'
  | 'fraction-pizza'
  | 'geometry-builder'
  | 'brain-booster'
  | 'counting'
  | 'matching'
  | 'big-small';

export interface GameInfo {
  id: GameType;
  name: string;
  description: string;
  icon: string;
  color: string;
  stages: LearningStage[];
  minAge: number;
}

export interface ParentSettings {
  pin: string;
  dailyLimitMinutes: number;
  notificationsEnabled: boolean;
}
