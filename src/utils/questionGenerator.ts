import { Question } from '../types';
import { LearningStage } from '../constants/stages';

const FRUITS = ['🍎', '🍌', '🍊', '🥭', '🍇', '🍉', '🍓', '🍍', '🥝', '🍑'];
const ANIMALS = ['🦁', '🐘', '🦒', '🐼', '🦊', '🐰', '🐸', '🐵', '🐯', '🐨'];
const SHAPES = [
  { name: 'Circle', emoji: '🔵', sides: 0 },
  { name: 'Square', emoji: '🟦', sides: 4 },
  { name: 'Triangle', emoji: '🔺', sides: 3 },
  { name: 'Rectangle', emoji: '▬', sides: 4 },
  { name: 'Star', emoji: '⭐', sides: 5 },
  { name: 'Heart', emoji: '❤️', sides: 0 },
];
const COLORS_LIST = [
  { name: 'Red', emoji: '🔴', hex: '#EF5350' },
  { name: 'Blue', emoji: '🔵', hex: '#42A5F5' },
  { name: 'Green', emoji: '🟢', hex: '#66BB6A' },
  { name: 'Yellow', emoji: '🟡', hex: '#FFEE58' },
  { name: 'Orange', emoji: '🟠', hex: '#FFA726' },
  { name: 'Purple', emoji: '🟣', hex: '#AB47BC' },
];

const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const shuffle = <T,>(arr: T[]): T[] => [...arr].sort(() => Math.random() - 0.5);

// Number recognition 1-10 (Creche)
export const generateNumberRecognition = (count: number = 5): Question[] => {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    const num = randomInt(1, 10);
    const options = shuffle([num, ...Array.from({ length: 3 }, () => {
      let n;
      do { n = randomInt(1, 10); } while (n === num);
      return n;
    })]);
    questions.push({
      id: `nr-${i}-${Date.now()}`,
      type: 'number-recognition',
      question: `Which number is this?`,
      options,
      correctAnswer: num,
      difficulty: 'easy',
      audioText: `Find the number ${num}`,
      explanation: `Great! That's the number ${num}!`,
    });
  }
  return questions;
};

// Counting objects
export const generateCounting = (max: number = 10, count: number = 5): Question[] => {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    const num = randomInt(1, max);
    const fruit = pick(FRUITS);
    const options = shuffle([num, ...Array.from({ length: 3 }, () => {
      let n;
      do { n = randomInt(1, max); } while (n === num);
      return n;
    })]);
    questions.push({
      id: `count-${i}-${Date.now()}`,
      type: 'counting',
      question: `How many ${fruit} do you see?`,
      options,
      correctAnswer: num,
      difficulty: max <= 5 ? 'easy' : 'medium',
      audioText: `Count the ${fruit}. How many are there?`,
      explanation: `There are ${num} ${fruit}!`,
      // We store the count so UI can render the emojis
    });
  }
  return questions;
};

// Shape recognition
export const generateShapeQuestions = (count: number = 5): Question[] => {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    const shape = pick(SHAPES);
    const wrong = shuffle(SHAPES.filter((s) => s.name !== shape.name)).slice(0, 3);
    const options = shuffle([shape.name, ...wrong.map((w) => w.name)]);
    questions.push({
      id: `shape-${i}-${Date.now()}`,
      type: 'shape',
      question: `What shape is this? ${shape.emoji}`,
      options,
      correctAnswer: shape.name,
      difficulty: 'easy',
      audioText: `What shape is this?`,
      explanation: `Yes! It's a ${shape.name}!`,
    });
  }
  return questions;
};

// Big and Small
export const generateBigSmall = (count: number = 5): Question[] => {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    const askBig = Math.random() > 0.5;
    questions.push({
      id: `bs-${i}-${Date.now()}`,
      type: 'big-small',
      question: askBig ? 'Which one is BIGGER?' : 'Which one is SMALLER?',
      options: ['A', 'B'],
      correctAnswer: askBig ? 'A' : 'B', // UI will make A the bigger one randomly
      difficulty: 'easy',
      audioText: askBig ? 'Tap the bigger one' : 'Tap the smaller one',
      explanation: askBig ? 'Yes! That one is bigger!' : 'Yes! That one is smaller!',
    });
  }
  return questions;
};

// Addition (Fruit Addition)
export const generateAddition = (max: number = 10, count: number = 5): Question[] => {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    const a = randomInt(1, Math.floor(max / 2));
    const b = randomInt(1, max - a);
    const answer = a + b;
    const options = shuffle([answer, ...Array.from({ length: 3 }, () => {
      let n;
      do { n = randomInt(1, max + 5); } while (n === answer);
      return n;
    })]);
    const fruit = pick(FRUITS);
    questions.push({
      id: `add-${i}-${Date.now()}`,
      type: 'addition',
      question: `${a} + ${b} = ?`,
      options,
      correctAnswer: answer,
      difficulty: max <= 10 ? 'easy' : max <= 20 ? 'medium' : 'hard',
      audioText: `What is ${a} plus ${b}?`,
      explanation: `${a} + ${b} = ${answer}. Well done!`,
    });
  }
  return questions;
};

// Subtraction
export const generateSubtraction = (max: number = 10, count: number = 5): Question[] => {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    const a = randomInt(2, max);
    const b = randomInt(1, a);
    const answer = a - b;
    const options = shuffle([answer, ...Array.from({ length: 3 }, () => {
      let n;
      do { n = randomInt(0, max); } while (n === answer);
      return n;
    })]);
    questions.push({
      id: `sub-${i}-${Date.now()}`,
      type: 'subtraction',
      question: `${a} − ${b} = ?`,
      options,
      correctAnswer: answer,
      difficulty: max <= 10 ? 'easy' : max <= 20 ? 'medium' : 'hard',
      audioText: `What is ${a} take away ${b}?`,
      explanation: `${a} − ${b} = ${answer}. Fantastic!`,
    });
  }
  return questions;
};

// Missing number in sequence
export const generateMissingNumber = (max: number = 20, count: number = 5): Question[] => {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    const start = randomInt(1, max - 5);
    const sequence = [start, start + 1, start + 2, start + 3, start + 4];
    const missingIndex = randomInt(1, 3);
    const answer = sequence[missingIndex];
    sequence[missingIndex] = -1; // placeholder
    const options = shuffle([answer, ...Array.from({ length: 3 }, () => {
      let n;
      do { n = randomInt(1, max); } while (n === answer);
      return n;
    })]);
    questions.push({
      id: `miss-${i}-${Date.now()}`,
      type: 'missing-number',
      question: `What number is missing? ${sequence.map((n) => (n === -1 ? '?' : n)).join('  ')}`,
      options,
      correctAnswer: answer,
      difficulty: 'medium',
      audioText: `What number is missing in the sequence?`,
      explanation: `The missing number is ${answer}!`,
    });
  }
  return questions;
};

// Multiplication
export const generateMultiplication = (maxTable: number = 5, count: number = 5): Question[] => {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    const a = randomInt(1, maxTable);
    const b = randomInt(1, maxTable);
    const answer = a * b;
    const options = shuffle([answer, ...Array.from({ length: 3 }, () => {
      let n;
      do { n = randomInt(1, maxTable * maxTable + 5); } while (n === answer);
      return n;
    })]);
    questions.push({
      id: `mul-${i}-${Date.now()}`,
      type: 'multiplication',
      question: `${a} × ${b} = ?`,
      options,
      correctAnswer: answer,
      difficulty: maxTable <= 5 ? 'medium' : 'hard',
      audioText: `What is ${a} times ${b}?`,
      explanation: `${a} × ${b} = ${answer}. Awesome!`,
    });
  }
  return questions;
};

// Colour count
export const generateColourCount = (count: number = 5): Question[] => {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    const targetColor = pick(COLORS_LIST);
    const total = randomInt(3, 8);
    const targetCount = randomInt(1, total - 1);
    questions.push({
      id: `cc-${i}-${Date.now()}`,
      type: 'colour-count',
      question: `How many ${targetColor.name} objects are there?`,
      options: shuffle([targetCount, targetCount + 1, targetCount - 1 || 1, targetCount + 2].filter((n) => n > 0)),
      correctAnswer: targetCount,
      difficulty: 'easy',
      audioText: `Count the ${targetColor.name} ones`,
      explanation: `There are ${targetCount} ${targetColor.name} objects!`,
    });
  }
  return questions;
};

// Division – Sharing Is Caring
export const generateDivision = (max: number = 20, count: number = 5): Question[] => {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    const divisor = randomInt(2, 5);
    const quotient = randomInt(1, Math.floor(max / divisor));
    const dividend = divisor * quotient;
    const answer = quotient;
    const options = shuffle([
      answer,
      ...Array.from({ length: 3 }, () => {
        let n;
        do {
          n = randomInt(1, Math.max(10, answer + 4));
        } while (n === answer);
        return n;
      }),
    ]);
    const item = pick(FRUITS);
    questions.push({
      id: `div-${i}-${Date.now()}`,
      type: 'division',
      question: `Share ${dividend} ${item} equally among ${divisor} friends. How many does each get?`,
      options,
      correctAnswer: answer,
      difficulty: max <= 12 ? 'medium' : 'hard',
      audioText: `Share ${dividend} equally among ${divisor}. How many each?`,
      explanation: `${dividend} ÷ ${divisor} = ${answer}. Each friend gets ${answer}!`,
    });
  }
  return questions;
};

// Fraction Pizza
export const generateFractions = (count: number = 5): Question[] => {
  const questions: Question[] = [];
  const fractions = [
    { num: 1, den: 2, label: '1/2', desc: 'half' },
    { num: 1, den: 3, label: '1/3', desc: 'one third' },
    { num: 1, den: 4, label: '1/4', desc: 'one quarter' },
    { num: 2, den: 4, label: '2/4', desc: 'two quarters' },
    { num: 3, den: 4, label: '3/4', desc: 'three quarters' },
    { num: 1, den: 2, label: '½', desc: 'half' },
    { num: 2, den: 3, label: '2/3', desc: 'two thirds' },
  ];
  for (let i = 0; i < count; i++) {
    const f = pick(fractions);
    const wrong = shuffle(fractions.filter((x) => x.label !== f.label)).slice(0, 3);
    const options = shuffle([f.label, ...wrong.map((w) => w.label)]);
    questions.push({
      id: `frac-${i}-${Date.now()}`,
      type: 'fraction',
      question: `A pizza is cut into ${f.den} equal slices. You eat ${f.num}. What fraction did you eat? 🍕`,
      options,
      correctAnswer: f.label,
      difficulty: 'medium',
      audioText: `You ate ${f.num} out of ${f.den} slices. What fraction is that?`,
      explanation: `You ate ${f.label} of the pizza! That's ${f.desc}.`,
    });
  }
  return questions;
};

// Shopping Adventure (Naira)
export const generateShopping = (count: number = 5): Question[] => {
  const questions: Question[] = [];
  const items = [
    { name: 'mango', emoji: '🥭', price: 50 },
    { name: 'banana', emoji: '🍌', price: 20 },
    { name: 'orange', emoji: '🍊', price: 30 },
    { name: 'book', emoji: '📚', price: 100 },
    { name: 'pencil', emoji: '✏️', price: 25 },
    { name: 'ball', emoji: '⚽', price: 150 },
    { name: 'toy car', emoji: '🚗', price: 200 },
    { name: 'apple', emoji: '🍎', price: 40 },
  ];
  for (let i = 0; i < count; i++) {
    const type = randomInt(0, 2); // 0: single price, 1: total of 2, 2: change
    if (type === 0) {
      const item = pick(items);
      const options = shuffle([
        item.price,
        item.price + 10,
        item.price - 10 > 0 ? item.price - 10 : item.price + 20,
        item.price + 25,
      ]);
      questions.push({
        id: `shop-${i}-${Date.now()}`,
        type: 'shopping',
        question: `How much does one ${item.name} ${item.emoji} cost?`,
        options: options.map((p) => `₦${p}`),
        correctAnswer: `₦${item.price}`,
        difficulty: 'easy',
        audioText: `How much is the ${item.name}?`,
        explanation: `The ${item.name} costs ₦${item.price}.`,
      });
    } else if (type === 1) {
      const a = pick(items);
      const b = pick(items);
      const total = a.price + b.price;
      const options = shuffle([
        total,
        total + 20,
        total - 15 > 0 ? total - 15 : total + 30,
        total + 50,
      ]);
      questions.push({
        id: `shop-${i}-${Date.now()}`,
        type: 'shopping',
        question: `You buy ${a.emoji} (₦${a.price}) and ${b.emoji} (₦${b.price}). What is the total?`,
        options: options.map((p) => `₦${p}`),
        correctAnswer: `₦${total}`,
        difficulty: 'medium',
        audioText: `What is the total cost?`,
        explanation: `₦${a.price} + ₦${b.price} = ₦${total}.`,
      });
    } else {
      const item = pick(items);
      const paid = item.price + randomInt(1, 5) * 50;
      const change = paid - item.price;
      const options = shuffle([
        change,
        change + 20,
        change - 10 > 0 ? change - 10 : change + 30,
        change + 50,
      ]);
      questions.push({
        id: `shop-${i}-${Date.now()}`,
        type: 'shopping',
        question: `You buy a ${item.name} ${item.emoji} for ₦${item.price} and pay with ₦${paid}. How much change do you get?`,
        options: options.map((p) => `₦${p}`),
        correctAnswer: `₦${change}`,
        difficulty: 'medium',
        audioText: `How much change do you get?`,
        explanation: `₦${paid} − ₦${item.price} = ₦${change} change.`,
      });
    }
  }
  return questions;
};

// Time Challenge (basic clock reading)
export const generateTime = (count: number = 5): Question[] => {
  const questions: Question[] = [];
  const times = [
    { h: 1, m: 0, label: '1:00', spoken: 'one oclock' },
    { h: 2, m: 0, label: '2:00', spoken: 'two oclock' },
    { h: 3, m: 0, label: '3:00', spoken: 'three oclock' },
    { h: 4, m: 30, label: '4:30', spoken: 'half past four' },
    { h: 5, m: 0, label: '5:00', spoken: 'five oclock' },
    { h: 6, m: 30, label: '6:30', spoken: 'half past six' },
    { h: 7, m: 0, label: '7:00', spoken: 'seven oclock' },
    { h: 8, m: 30, label: '8:30', spoken: 'half past eight' },
    { h: 9, m: 0, label: '9:00', spoken: 'nine oclock' },
    { h: 10, m: 0, label: '10:00', spoken: 'ten oclock' },
    { h: 12, m: 0, label: '12:00', spoken: 'twelve oclock' },
    { h: 3, m: 30, label: '3:30', spoken: 'half past three' },
  ];
  for (let i = 0; i < count; i++) {
    const t = pick(times);
    const wrong = shuffle(times.filter((x) => x.label !== t.label)).slice(0, 3);
    const options = shuffle([t.label, ...wrong.map((w) => w.label)]);
    questions.push({
      id: `time-${i}-${Date.now()}`,
      type: 'time',
      question: `What time is it? 🕒 (Hour hand near ${t.h}, minute hand at ${t.m === 0 ? '12' : '6'})`,
      options,
      correctAnswer: t.label,
      difficulty: t.m === 0 ? 'easy' : 'medium',
      audioText: `What time is shown on the clock?`,
      explanation: `It's ${t.spoken}! (${t.label})`,
    });
  }
  return questions;
};

// Geometry – sides / shape properties
export const generateGeometry = (count: number = 5): Question[] => {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    const shape = pick(SHAPES.filter((s) => s.sides > 0));
    const askSides = Math.random() > 0.4;
    if (askSides) {
      const options = shuffle([
        shape.sides,
        shape.sides + 1,
        shape.sides - 1 > 0 ? shape.sides - 1 : shape.sides + 2,
        shape.sides + 2,
      ]);
      questions.push({
        id: `geo-${i}-${Date.now()}`,
        type: 'geometry',
        question: `How many sides does a ${shape.name} ${shape.emoji} have?`,
        options,
        correctAnswer: shape.sides,
        difficulty: 'easy',
        audioText: `How many sides does a ${shape.name} have?`,
        explanation: `A ${shape.name} has ${shape.sides} sides!`,
      });
    } else {
      const wrong = shuffle(SHAPES.filter((s) => s.name !== shape.name)).slice(0, 3);
      const options = shuffle([shape.name, ...wrong.map((w) => w.name)]);
      questions.push({
        id: `geo-${i}-${Date.now()}`,
        type: 'geometry',
        question: `Which shape has ${shape.sides} sides? ${shape.emoji}`,
        options,
        correctAnswer: shape.name,
        difficulty: 'easy',
        audioText: `Which shape has ${shape.sides} sides?`,
        explanation: `Yes, the ${shape.name} has ${shape.sides} sides!`,
      });
    }
  }
  return questions;
};

// Generate based on stage and game type
export const generateQuestionsForGame = (
  gameType: string,
  stage: LearningStage,
  count: number = 5
): Question[] => {
  switch (gameType) {
    case 'number-hunter':
    case 'number-recognition':
      return generateNumberRecognition(count);
    case 'counting':
    case 'colour-count':
      return stage === 'creche' ? generateCounting(5, count) : generateCounting(10, count);
    case 'shape-explorer':
      return generateShapeQuestions(count);
    case 'big-small':
      return generateBigSmall(count);
    case 'fruit-addition':
    case 'addition':
      if (stage === 'creche') return generateAddition(5, count);
      if (stage === 'nursery') return generateAddition(10, count);
      if (stage === 'primary1-3') return generateAddition(20, count);
      return generateAddition(50, count);
    case 'take-away':
    case 'subtraction':
      if (stage === 'creche' || stage === 'nursery') return generateSubtraction(10, count);
      if (stage === 'primary1-3') return generateSubtraction(20, count);
      return generateSubtraction(50, count);
    case 'missing-number':
      return generateMissingNumber(stage === 'creche' ? 10 : 20, count);
    case 'multiplication-race':
      return generateMultiplication(stage === 'primary1-3' ? 5 : 12, count);
    case 'sharing':
    case 'division':
      if (stage === 'primary1-3') return generateDivision(20, count);
      return generateDivision(50, count);
    case 'fraction-pizza':
    case 'fractions':
      return generateFractions(count);
    case 'shopping':
      return generateShopping(count);
    case 'time-challenge':
    case 'time':
      return generateTime(count);
    case 'geometry-builder':
    case 'geometry':
      return generateGeometry(count);
    default:
      return generateNumberRecognition(count);
  }
};

export { FRUITS, ANIMALS, SHAPES, COLORS_LIST };
