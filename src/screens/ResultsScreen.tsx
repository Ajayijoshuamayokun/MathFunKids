import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { FunButton } from '../components/FunButton';
import { MathyMascot } from '../components/MathyMascot';
import { StarBurst, PopIn, SlideUp } from '../components/AnimatedComponents';
import { GameResult } from '../types';
import { useApp } from '../context/AppContext';
import { playSound, speak } from '../utils/sound';

interface ResultsScreenProps {
  result: GameResult;
  onPlayAgain: () => void;
  onHome: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  result,
  onPlayAgain,
  onHome,
}) => {
  const { soundMuted } = useApp();
  const [showBurst, setShowBurst] = useState(true);
  const percentage = Math.round((result.score / result.total) * 100);

  let message = 'Great effort! Keep practising!';
  let mood: 'happy' | 'excited' | 'celebrate' = 'happy';
  if (percentage >= 90) {
    message = 'Amazing! You are a maths superstar! 🌟';
    mood = 'celebrate';
  } else if (percentage >= 70) {
    message = 'Wonderful job! You are getting so good!';
    mood = 'excited';
  } else if (percentage >= 50) {
    message = 'Nice work! Practice makes perfect!';
    mood = 'happy';
  }

  useEffect(() => {
    playSound('success');
    if (!soundMuted) {
      setTimeout(() => speak(message), 400);
    }
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={['#FFF8E1', '#FFECB3', '#FFE082']} style={styles.container}>
        <StarBurst visible={showBurst} onDone={() => setShowBurst(false)} />

        <PopIn>
          <MathyMascot size="large" mood={mood} message={message} />
        </PopIn>

        <SlideUp delay={150}>
          <View style={styles.card}>
            <Text style={styles.title}>Game Complete!</Text>

            <View style={styles.scoreCircle}>
              <View style={styles.scoreInner}>
                <Text style={styles.scoreBig}>{result.score}</Text>
                <Text style={styles.scoreOf}>out of {result.total}</Text>
              </View>
            </View>

            <View style={styles.rewardsRow}>
              <View style={styles.rewardItem}>
                <Text style={styles.rewardEmoji}>⭐</Text>
                <Text style={styles.rewardValue}>+{result.starsEarned}</Text>
                <Text style={styles.rewardLabel}>Stars</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.rewardItem}>
                <Text style={styles.rewardEmoji}>🪙</Text>
                <Text style={styles.rewardValue}>+{result.coinsEarned}</Text>
                <Text style={styles.rewardLabel}>Coins</Text>
              </View>
            </View>

            <View style={styles.percentBadge}>
              <Text style={styles.percent}>{percentage}% Correct</Text>
            </View>

            {result.correctStreak > 2 && (
              <Text style={styles.streak}>🔥 {result.correctStreak} correct in a row!</Text>
            )}
          </View>
        </SlideUp>

        <SlideUp delay={300}>
          <View style={styles.buttons}>
            <FunButton
              title="Play Again"
              onPress={onPlayAgain}
              colors={[COLORS.primary, COLORS.primaryDark]}
              size="large"
              icon="🔄"
            />
            <FunButton
              title="Back Home"
              onPress={onHome}
              colors={[COLORS.secondary, COLORS.secondaryDark]}
              size="medium"
              style={{ marginTop: SPACING.md }}
            />
          </View>
        </SlideUp>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flex: 1,
    padding: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.lg,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xl + 4,
    padding: SPACING.xl,
    alignItems: 'center',
    width: '100%',
    ...SHADOWS.large,
  },
  title: {
    fontSize: FONTS.h2,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  scoreCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
    borderWidth: 6,
    borderColor: COLORS.primary,
  },
  scoreInner: {
    alignItems: 'center',
  },
  scoreBig: {
    fontSize: 52,
    fontWeight: '900',
    color: COLORS.primaryDark,
  },
  scoreOf: {
    fontSize: FONTS.bodySmall,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  rewardsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
    marginBottom: SPACING.md,
  },
  rewardItem: {
    alignItems: 'center',
    minWidth: 80,
  },
  divider: {
    width: 1,
    height: 50,
    backgroundColor: COLORS.gray300,
  },
  rewardEmoji: {
    fontSize: 36,
  },
  rewardValue: {
    fontSize: FONTS.h2,
    fontWeight: '900',
    color: COLORS.textPrimary,
  },
  rewardLabel: {
    fontSize: FONTS.caption,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  percentBadge: {
    backgroundColor: COLORS.success + '22',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.full,
  },
  percent: {
    fontSize: FONTS.h4,
    fontWeight: '800',
    color: COLORS.success,
  },
  streak: {
    fontSize: FONTS.body,
    color: COLORS.secondary,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
  buttons: {
    width: '100%',
    alignItems: 'center',
  },
});
