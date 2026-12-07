import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';

interface RewardBarProps {
  stars: number;
  coins: number;
  diamonds?: number;
  compact?: boolean;
}

export const RewardBar: React.FC<RewardBarProps> = ({
  stars,
  coins,
  diamonds = 0,
  compact = false,
}) => {
  const starScale = useRef(new Animated.Value(1)).current;
  const coinScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(starScale, { toValue: 1.25, duration: 150, useNativeDriver: true }),
      Animated.spring(starScale, { toValue: 1, friction: 4, useNativeDriver: true }),
    ]).start();
  }, [stars]);

  useEffect(() => {
    Animated.sequence([
      Animated.timing(coinScale, { toValue: 1.25, duration: 150, useNativeDriver: true }),
      Animated.spring(coinScale, { toValue: 1, friction: 4, useNativeDriver: true }),
    ]).start();
  }, [coins]);

  return (
    <View style={[styles.container, compact && styles.compact]}>
      <View style={styles.item}>
        <Animated.Text style={[styles.emoji, { transform: [{ scale: starScale }] }]}>
          ⭐
        </Animated.Text>
        <Text style={[styles.value, compact && styles.valueCompact]}>{stars}</Text>
      </View>
      <View style={styles.item}>
        <Animated.Text style={[styles.emoji, { transform: [{ scale: coinScale }] }]}>
          🪙
        </Animated.Text>
        <Text style={[styles.value, compact && styles.valueCompact]}>{coins}</Text>
      </View>
      {diamonds > 0 && (
        <View style={styles.item}>
          <Text style={styles.emoji}>💎</Text>
          <Text style={[styles.value, compact && styles.valueCompact]}>{diamonds}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: SPACING.md,
    alignItems: 'center',
    ...SHADOWS.small,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.8)',
  },
  compact: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    gap: SPACING.sm,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  emoji: {
    fontSize: 18,
  },
  value: {
    fontSize: FONTS.body,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  valueCompact: {
    fontSize: FONTS.bodySmall,
  },
});
