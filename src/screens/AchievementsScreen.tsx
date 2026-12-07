import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';
import { PopIn, SlideUp } from '../components/AnimatedComponents';

const ALL_BADGES = [
  { id: 'perfect-score', emoji: '🎯', name: 'Perfect Score', desc: 'Get every question right in a game' },
  { id: 'star-collector', emoji: '⭐', name: 'Star Collector', desc: 'Earn 3 stars in a single game' },
  { id: 'on-fire', emoji: '🔥', name: 'On Fire', desc: 'Reach a 3-day learning streak' },
  { id: 'curious-mind', emoji: '🧠', name: 'Curious Mind', desc: 'Answer 50 questions' },
  { id: 'explorer', emoji: '🗺️', name: 'Explorer', desc: 'Try 5 different games' },
  { id: 'pizza-master', emoji: '🍕', name: 'Pizza Master', desc: 'Do well in Fraction Pizza' },
  { id: 'smart-shopper', emoji: '🛒', name: 'Smart Shopper', desc: 'Do well in Shopping Adventure' },
  { id: 'kind-sharer', emoji: '🤝', name: 'Kind Sharer', desc: 'Do well in Sharing Is Caring' },
];

interface AchievementsScreenProps {
  onBack: () => void;
}

export const AchievementsScreen: React.FC<AchievementsScreenProps> = ({ onBack }) => {
  const { currentChild } = useApp();
  if (!currentChild) return null;

  const earned = currentChild.badges || [];

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={['#F3E5F5', '#E1BEE7']} style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Achievements</Text>
          <View style={{ width: 60 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scroll}>
          <PopIn>
            <View style={styles.summary}>
              <Text style={styles.summaryEmoji}>🏆</Text>
              <Text style={styles.summaryText}>
                {earned.length} / {ALL_BADGES.length} badges earned
              </Text>
            </View>
          </PopIn>

          {ALL_BADGES.map((badge, i) => {
            const unlocked = earned.includes(badge.id);
            return (
              <SlideUp key={badge.id} delay={i * 50}>
                <View style={[styles.badgeCard, !unlocked && styles.locked]}>
                  <Text style={[styles.badgeEmoji, !unlocked && styles.lockedEmoji]}>
                    {unlocked ? badge.emoji : '🔒'}
                  </Text>
                  <View style={styles.badgeInfo}>
                    <Text style={[styles.badgeName, !unlocked && styles.lockedText]}>
                      {badge.name}
                    </Text>
                    <Text style={styles.badgeDesc}>{badge.desc}</Text>
                  </View>
                  {unlocked && <Text style={styles.check}>✓</Text>}
                </View>
              </SlideUp>
            );
          })}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
  },
  backBtn: { padding: SPACING.sm },
  backText: {
    fontSize: FONTS.body,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  title: {
    fontSize: FONTS.h2,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  scroll: {
    padding: SPACING.md,
    paddingBottom: 40,
  },
  summary: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.lg,
    ...SHADOWS.medium,
  },
  summaryEmoji: { fontSize: 48 },
  summaryText: {
    fontSize: FONTS.h3,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginTop: 8,
  },
  badgeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    gap: SPACING.md,
    ...SHADOWS.small,
  },
  locked: {
    opacity: 0.65,
  },
  badgeEmoji: {
    fontSize: 36,
  },
  lockedEmoji: {
    opacity: 0.5,
  },
  badgeInfo: {
    flex: 1,
  },
  badgeName: {
    fontSize: FONTS.body,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  lockedText: {
    color: COLORS.gray600,
  },
  badgeDesc: {
    fontSize: FONTS.caption,
    color: COLORS.textSecondary,
  },
  check: {
    fontSize: 22,
    color: COLORS.success,
    fontWeight: '800',
  },
});
