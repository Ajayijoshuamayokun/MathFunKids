import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  SafeAreaView,
  Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Question, GameResult } from '../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { FunButton } from './FunButton';
import { MathyMascot } from './MathyMascot';
import { StarBurst, PopIn, SlideUp } from './AnimatedComponents';
import { useApp } from '../context/AppContext';
import { FRUITS } from '../utils/questionGenerator';
import { playSound, speak, setMuted } from '../utils/sound';

const { width } = Dimensions.get('window');

interface GameScreenProps {
  questions: Question[];
  gameTitle: string;
  gameColor: string[];
  topicId: string;
  onComplete: (result: GameResult) => void;
  onExit: () => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({
  questions,
  gameTitle,
  gameColor,
  topicId,
  onComplete,
  onExit,
}) => {
  const { soundMuted, recordGameResult } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [streak, setStreak] = useState(0);
  const [showBurst, setShowBurst] = useState(false);
  const [startTime] = useState(Date.now());

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const optionScales = useRef(
    Array.from({ length: 4 }).map(() => new Animated.Value(1))
  ).current;

  const currentQuestion = questions[currentIndex];
  const progress = (currentIndex / questions.length) * 100;

  useEffect(() => {
    setMuted(soundMuted);
  }, [soundMuted]);

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [progress]);

  useEffect(() => {
    if (currentQuestion?.audioText) {
      const t = setTimeout(() => speak(currentQuestion.audioText!), 300);
      return () => clearTimeout(t);
    }
  }, [currentIndex, currentQuestion]);

  useEffect(() => {
    optionScales.forEach((s) => s.setValue(1));
    scaleAnim.setValue(1);
    shakeAnim.setValue(0);
  }, [currentIndex]);

  const animateCorrect = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.08,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const animateWrong = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 12, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -12, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -8, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const handleAnswer = (answer: string | number, index: number) => {
    if (showFeedback) return;
    setSelected(answer);
    const correct = answer === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setShowFeedback(true);

    Animated.sequence([
      Animated.timing(optionScales[index], {
        toValue: 0.9,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.spring(optionScales[index], {
        toValue: 1.05,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();

    if (correct) {
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
      setShowBurst(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      playSound('correct');
      speak(currentQuestion.explanation || 'Correct! Great job!');
      animateCorrect();
    } else {
      setStreak(0);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      playSound('wrong');
      speak(`Oops! The correct answer is ${currentQuestion.correctAnswer}`);
      animateWrong();
    }
  };

  const handleNext = async () => {
    playSound('whoosh');
    if (currentIndex + 1 >= questions.length) {
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      const starsEarned =
        score >= questions.length * 0.8 ? 3 : score >= questions.length * 0.5 ? 2 : 1;
      const coinsEarned = score * 5 + Math.min(streak, 5) * 3;
      const result: GameResult = {
        score,
        total: questions.length,
        starsEarned,
        coinsEarned,
        timeSpent,
        correctStreak: streak,
      };
      await recordGameResult(topicId, result);
      playSound('success');
      onComplete(result);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelected(null);
      setShowFeedback(false);
      setShowBurst(false);
    }
  };

  const renderCountingVisual = () => {
    if (currentQuestion.type !== 'counting' && currentQuestion.type !== 'colour-count') {
      return null;
    }
    const count = Number(currentQuestion.correctAnswer);
    const fruit = FRUITS[currentIndex % FRUITS.length];
    return (
      <View style={styles.visualRow}>
        {Array.from({ length: Math.min(count, 12) }).map((_, i) => (
          <PopIn key={i} delay={i * 60}>
            <Text style={styles.visualEmoji}>{fruit}</Text>
          </PopIn>
        ))}
      </View>
    );
  };

  if (!currentQuestion) return null;

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={gameColor} style={styles.container}>
        <View style={[styles.decorCircle, styles.decorTopLeft]} />
        <View style={[styles.decorCircle, styles.decorBottomRight]} />

        <View style={styles.header}>
          <TouchableOpacity onPress={onExit} style={styles.exitBtn}>
            <Text style={styles.exitText}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.gameTitle} numberOfLines={1}>
            {gameTitle}
          </Text>
          <View style={styles.scoreBox}>
            <Text style={styles.scoreText}>⭐ {score}</Text>
          </View>
        </View>

        <View style={styles.progressContainer}>
          <Animated.View style={[styles.progressBar, { width: progressWidth }]} />
        </View>
        <Text style={styles.progressText}>
          Question {currentIndex + 1} of {questions.length}
          {streak >= 2 ? `  •  🔥 ${streak} streak` : ''}
        </Text>

        <Animated.View
          style={[
            styles.card,
            {
              transform: [{ scale: scaleAnim }, { translateX: shakeAnim }],
            },
          ]}
        >
          <StarBurst visible={showBurst} onDone={() => setShowBurst(false)} />

          <SlideUp>
            <Text style={styles.questionText}>{currentQuestion.question}</Text>
          </SlideUp>

          {renderCountingVisual()}

          <View style={styles.optionsGrid}>
            {currentQuestion.options?.map((opt, idx) => {
              const isSelected = selected === opt;
              const isRight = opt === currentQuestion.correctAnswer;
              let bgColor = COLORS.white;
              let borderColor = COLORS.gray200;
              let textColor = COLORS.textPrimary;

              if (showFeedback) {
                if (isSelected && isCorrect) {
                  bgColor = COLORS.success;
                  borderColor = '#2E7D32';
                  textColor = COLORS.white;
                } else if (isSelected && !isCorrect) {
                  bgColor = COLORS.error;
                  borderColor = '#C62828';
                  textColor = COLORS.white;
                } else if (isRight) {
                  bgColor = COLORS.success;
                  borderColor = '#2E7D32';
                  textColor = COLORS.white;
                }
              }

              return (
                <Animated.View
                  key={idx}
                  style={{ transform: [{ scale: optionScales[idx] }] }}
                >
                  <TouchableOpacity
                    style={[
                      styles.optionBtn,
                      {
                        backgroundColor: bgColor,
                        borderColor,
                      },
                    ]}
                    onPress={() => handleAnswer(opt, idx)}
                    disabled={showFeedback}
                    activeOpacity={0.85}
                  >
                    <Text style={[styles.optionText, { color: textColor }]}>
                      {opt}
                    </Text>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </View>

          {showFeedback && (
            <PopIn>
              <View style={styles.feedback}>
                <Text style={styles.feedbackEmoji}>
                  {isCorrect ? '🎉' : '💪'}
                </Text>
                <Text
                  style={[
                    styles.feedbackText,
                    { color: isCorrect ? COLORS.success : COLORS.secondary },
                  ]}
                >
                  {isCorrect
                    ? streak >= 3
                      ? `Amazing streak! ×${streak}`
                      : 'Awesome!'
                    : 'Keep trying – you got this!'}
                </Text>
                <FunButton
                  title={
                    currentIndex + 1 >= questions.length
                      ? 'See Results 🏆'
                      : 'Next Question →'
                  }
                  onPress={handleNext}
                  colors={
                    isCorrect
                      ? [COLORS.success, '#2E7D32']
                      : [COLORS.secondary, COLORS.secondaryDark]
                  }
                  size="medium"
                />
              </View>
            </PopIn>
          )}
        </Animated.View>

        {!showFeedback && (
          <View style={styles.mathyArea}>
            <MathyMascot
              size="small"
              mood={streak >= 2 ? 'excited' : 'happy'}
              message={
                streak >= 3
                  ? "You're on fire! 🔥"
                  : streak >= 1
                  ? 'Keep going!'
                  : 'You can do it! 💪'
              }
            />
          </View>
        )}
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flex: 1,
    padding: SPACING.md,
  },
  decorCircle: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  decorTopLeft: {
    width: 180,
    height: 180,
    top: -60,
    left: -50,
  },
  decorBottomRight: {
    width: 220,
    height: 220,
    bottom: -80,
    right: -70,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  exitBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  exitText: {
    fontSize: 18,
    color: COLORS.white,
    fontWeight: '700',
  },
  gameTitle: {
    fontSize: FONTS.h3,
    fontWeight: '800',
    color: COLORS.white,
    textShadowColor: 'rgba(0,0,0,0.15)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    maxWidth: width * 0.5,
    textAlign: 'center',
  },
  scoreBox: {
    backgroundColor: 'rgba(255,255,255,0.28)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  scoreText: {
    fontSize: FONTS.body,
    fontWeight: '800',
    color: COLORS.white,
  },
  progressContainer: {
    height: 10,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressBar: {
    height: '100%',
    backgroundColor: COLORS.accent,
    borderRadius: 5,
  },
  progressText: {
    color: COLORS.white,
    fontSize: FONTS.caption,
    textAlign: 'center',
    marginBottom: SPACING.md,
    fontWeight: '600',
    opacity: 0.95,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xl + 4,
    padding: SPACING.lg,
    ...SHADOWS.large,
    marginBottom: SPACING.md,
    overflow: 'hidden',
  },
  questionText: {
    fontSize: FONTS.h2,
    fontWeight: '800',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    lineHeight: 34,
  },
  visualRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginBottom: SPACING.lg,
  },
  visualEmoji: {
    fontSize: 38,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: SPACING.md,
  },
  optionBtn: {
    width: (width - SPACING.md * 4 - SPACING.md) / 2,
    paddingVertical: SPACING.lg + 2,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    ...SHADOWS.small,
    borderWidth: 3,
  },
  optionText: {
    fontSize: FONTS.h2,
    fontWeight: '800',
  },
  feedback: {
    marginTop: SPACING.lg,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  feedbackEmoji: {
    fontSize: 52,
  },
  feedbackText: {
    fontSize: FONTS.h3,
    fontWeight: '800',
    marginBottom: 4,
  },
  mathyArea: {
    alignItems: 'center',
    marginTop: 4,
  },
});
