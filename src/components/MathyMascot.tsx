import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { BounceView, PopIn } from './AnimatedComponents';

interface MathyMascotProps {
  message?: string;
  size?: 'small' | 'medium' | 'large';
  mood?: 'happy' | 'excited' | 'thinking' | 'celebrate';
  animated?: boolean;
}

const MOODS = {
  happy: '🦁',
  excited: '🎉🦁',
  thinking: '🤔🦁',
  celebrate: '🌟🦁🌟',
};

export const MathyMascot: React.FC<MathyMascotProps> = ({
  message,
  size = 'medium',
  mood = 'happy',
  animated = true,
}) => {
  const sizeMap = {
    small: 52,
    medium: 88,
    large: 130,
  };

  const circleSize = sizeMap[size] + 24;

  const content = (
    <View style={styles.container}>
      <View
        style={[
          styles.mascotCircle,
          {
            width: circleSize,
            height: circleSize,
            borderRadius: circleSize / 2,
          },
        ]}
      >
        <View
          style={[
            styles.innerGlow,
            {
              width: circleSize - 12,
              height: circleSize - 12,
              borderRadius: (circleSize - 12) / 2,
            },
          ]}
        />
        <Text style={{ fontSize: sizeMap[size], zIndex: 2 }}>
          {MOODS[mood]}
        </Text>
      </View>
      {message && (
        <PopIn delay={200}>
          <View style={styles.bubble}>
            <View style={styles.bubbleTail} />
            <Text style={styles.message}>{message}</Text>
          </View>
        </PopIn>
      )}
    </View>
  );

  if (animated) {
    return <BounceView intensity={size === 'large' ? 10 : 6}>{content}</BounceView>;
  }
  return content;
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: SPACING.sm,
  },
  mascotCircle: {
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.medium,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  innerGlow: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  bubble: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    maxWidth: 290,
    ...SHADOWS.small,
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
  },
  bubbleTail: {
    position: 'absolute',
    top: -8,
    alignSelf: 'center',
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: COLORS.white,
  },
  message: {
    fontSize: FONTS.body,
    color: COLORS.textPrimary,
    textAlign: 'center',
    fontWeight: '700',
    lineHeight: 22,
  },
});
