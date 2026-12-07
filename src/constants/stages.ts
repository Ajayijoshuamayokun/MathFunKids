export type LearningStage = 'creche' | 'nursery' | 'primary1-3' | 'primary4-6';

export interface StageInfo {
  id: LearningStage;
  name: string;
  ageRange: string;
  description: string;
  color: string;
  topics: string[];
  minAge: number;
  maxAge: number;
}

export const STAGES: StageInfo[] = [
  {
    id: 'creche',
    name: 'Creche',
    ageRange: 'Ages 2–3',
    description: 'Early mathematical awareness through play',
    color: '#FF8A65',
    minAge: 2,
    maxAge: 3,
    topics: [
      'Numbers 1–10',
      'Counting Objects',
      'Colours',
      'Basic Shapes',
      'Big & Small',
      'More & Less',
      'Matching',
      'Sorting',
      'One & Many',
    ],
  },
  {
    id: 'nursery',
    name: 'Nursery',
    ageRange: 'Ages 3–5',
    description: 'Foundational mathematics skills',
    color: '#4DB6AC',
    minAge: 3,
    maxAge: 5,
    topics: [
      'Numbers 1–100',
      'Counting Forwards & Backwards',
      'Number Sequencing',
      'Introduction to Addition',
      'Introduction to Subtraction',
      'Shapes & Figures',
      'Patterns',
      'Comparing Numbers',
      'Simple Measurements',
      'Repeated Counting',
    ],
  },
  {
    id: 'primary1-3',
    name: 'Primary 1–3',
    ageRange: 'Ages 5–8',
    description: 'Basic operations and practical math',
    color: '#7E57C2',
    minAge: 5,
    maxAge: 8,
    topics: [
      'Addition & Subtraction',
      'Multiplication & Division',
      'Number Ordering',
      'Odd & Even',
      'Basic Fractions',
      'Shapes & Geometry',
      'Time & Calendar',
      'Money (₦)',
      'Measurement',
      'Word Problems',
      'Patterns & Sequences',
    ],
  },
  {
    id: 'primary4-6',
    name: 'Primary 4–6',
    ageRange: 'Ages 8–12',
    description: 'Advanced primary mathematics',
    color: '#42A5F5',
    minAge: 8,
    maxAge: 12,
    topics: [
      'Large Numbers & Place Value',
      'Long Multiplication & Division',
      'Fractions & Decimals',
      'Percentages',
      'Ratios & Proportions',
      'Factors, Multiples & Primes',
      'Basic Algebra',
      'Geometry, Perimeter & Area',
      'Angles',
      'Data Interpretation',
      'Mental Math',
      'Word Problems',
    ],
  },
];

export const getStageByAge = (age: number): LearningStage => {
  if (age <= 3) return 'creche';
  if (age <= 5) return 'nursery';
  if (age <= 8) return 'primary1-3';
  return 'primary4-6';
};

export const getStageInfo = (stageId: LearningStage): StageInfo => {
  return STAGES.find((s) => s.id === stageId) || STAGES[0];
};
