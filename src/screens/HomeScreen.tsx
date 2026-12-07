import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { RewardBar } from '../components/RewardBar';
import { MathyMascot } from '../components/MathyMascot';
import { useApp } from '../context/AppContext';
import { getStageInfo } from '../constants/stages';

const { width } = Dimensions.get('window');

interface HomeScreenProps {
  onPlayGames: () => void;
  onTopics: () => void;
  onDailyChallenge: () => void;
  onAchievements: () => void;
  onParentDashboard: () => void;
  onSwitchProfile: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onPlayGames,
  onTopics,
  onDailyChallenge,
  onAchievements,
  onParentDashboard,
  onSwitchProfile,
}) => {
  const { currentChild, soundMuted, toggleSound } = useApp();

  if (!currentChild) return null;

  const stageInfo = getStageInfo(currentChild.stage);
  const accuracy =
    currentChild.totalQuestionsAnswered > 0
      ? Math.round((currentChild.correctAnswers / currentChild.totalQuestionsAnswered) * 100)
      : 0;

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={['#E3F2FD', '#BBDEFB', '#90CAF9']} style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Top Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.profileBtn} onPress={onSwitchProfile}>
              <Text style={styles.avatar}>{currentChild.avatar}</Text>
              <View>
                <Text style={styles.greeting}>Hi, {currentChild.name}!</Text>
                <Text style={styles.stageLabel}>{stageInfo.name}</Text>
              </View>
            </TouchableOpacity>
            <View style={styles.headerRight}>
              <TouchableOpacity onPress={toggleSound} style={styles.iconBtn}>
                <Text style={styles.iconText}>{soundMuted ? '🔇' : '🔊'}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={onParentDashboard} style={styles.iconBtn}>
                <Text style={styles.iconText}>👨‍👩‍👧</Text>
              </TouchableOpacity>
            </View>
          </View>

          <RewardBar
            stars={currentChild.stars}
            coins={currentChild.coins}
            diamonds={currentChild.diamonds}
          />

          {/* Mathy Welcome */}
          <View style={styles.mascotSection}>
            <MathyMascot
              size="medium"
              mood="happy"
              message={`Ready for some math fun today, ${currentChild.name}? Let's go! 🚀`}
            />
          </View>

          {/* Continue Learning / Main CTA */}
          <TouchableOpacity style={styles.mainCard} onPress={onPlayGames} activeOpacity={0.9}>
            <LinearGradient
              colors={[COLORS.secondary, COLORS.secondaryDark]}
              style={styles.mainCardGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.mainCardEmoji}>🎮</Text>
              <View style={styles.mainCardText}>
                <Text style={styles.mainCardTitle}>Play Games</Text>
                <Text style={styles.mainCardSub}>Fun math adventures await!</Text>
              </View>
              <Text style={styles.mainCardArrow}>→</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Quick Actions Grid */}
          <View style={styles.grid}>
            <ActionCard
              emoji="📚"
              title="Topics"
              subtitle="Learn by subject"
              color={[COLORS.primary, COLORS.primaryDark]}
              onPress={onTopics}
            />
            <ActionCard
              emoji="⚡"
              title="Daily Challenge"
              subtitle="Earn bonus stars"
              color={['#FFD54F', '#FFA000']}
              onPress={onDailyChallenge}
            />
            <ActionCard
              emoji="🏆"
              title="Achievements"
              subtitle={`${currentChild.badges.length} badges`}
              color={['#AB47BC', '#8E24AA']}
              onPress={onAchievements}
            />
            <ActionCard
              emoji="📊"
              title="My Progress"
              subtitle={`${accuracy}% accuracy`}
              color={['#66BB6A', '#388E3C']}
              onPress={onTopics}
            />
          </View>

          {/* Streak */}
          {currentChild.streak > 0 && (
            <View style={styles.streakCard}>
              <Text style={styles.streakEmoji}>🔥</Text>
              <Text style={styles.streakText}>
                {currentChild.streak} day learning streak! Keep it up!
              </Text>
            </View>
          )}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const ActionCard = ({
  emoji,
  title,
  subtitle,
  color,
  onPress,
}: {
  emoji: string;
  title: string;
  subtitle: string;
  color: string[];
  onPress: () => void;
}) => (
  <TouchableOpacity style={styles.actionCard} onPress={onPress} activeOpacity={0.85}>
    <LinearGradient colors={color} style={styles.actionGradient}>
      <Text style={styles.actionEmoji}>{emoji}</Text>
      <Text style={styles.actionTitle}>{title}</Text>
      <Text style={styles.actionSub}>{subtitle}</Text>
    </LinearGradient>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flex: 1 },
  scroll: {
    padding: SPACING.md,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  profileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  avatar: {
    fontSize: 40,
    backgroundColor: COLORS.white,
    width: 56,
    height: 56,
    textAlign: 'center',
    lineHeight: 56,
    borderRadius: 28,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  greeting: {
    fontSize: FONTS.h3,

    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  stageLabel: {
    fontSize: FONTS.caption,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  headerRight: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.small,
  },
  iconText: {
    fontSize: 22,
  },
  mascotSection: {
    alignItems: 'center',
    marginVertical: SPACING.md,
  },
  mainCard: {
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    marginBottom: SPACING.md,
    ...SHADOWS.medium,
  },
  mainCardGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  mainCardEmoji: {
    fontSize: 40,
  },
  mainCardText: {
    flex: 1,
  },
  mainCardTitle: {
    fontSize: FONTS.h2,
    fontWeight: '800',
    color: COLORS.white,
  },
  mainCardSub: {
    fontSize: FONTS.bodySmall,
    color: 'rgba(255,255,255,0.85)',
  },
  mainCardArrow: {
    fontSize: 28,
    color: COLORS.white,
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },
  actionCard: {
    width: (width - SPACING.md * 3) / 2,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  actionGradient: {
    padding: SPACING.md,
    minHeight: 110,
    justifyContent: 'center',
  },
  actionEmoji: {
    fontSize: 28,
    marginBottom: 4,
  },
  actionTitle: {
    fontSize: FONTS.body,
    fontWeight: '800',
    color: COLORS.white,
  },
  actionSub: {
    fontSize: FONTS.caption,
    color: 'rgba(255,255,255,0.85)',
  },
  streakCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    gap: SPACING.sm,
    ...SHADOWS.small,
  },
  streakEmoji: {
    fontSize: 28,
  },
  streakText: {
    flex: 1,
    fontSize: FONTS.body,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
});
