import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { FunButton } from '../components/FunButton';
import { MathyMascot } from '../components/MathyMascot';
import { PopIn, SlideUp } from '../components/AnimatedComponents';

const { width } = Dimensions.get('window');

interface WelcomeScreenProps {
  onGetStarted: () => void;
  onContinue: () => void;
  hasChildren: boolean;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onGetStarted,
  onContinue,
  hasChildren,
}) => {
  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient
        colors={[COLORS.primary, '#29B6F6', '#81D4FA']}
        style={styles.container}
      >
        <View style={styles.content}>
          <PopIn>
            <View style={styles.logoArea}>
              <Text style={styles.logoEmoji}>🧮</Text>
              <Text style={styles.title}>MathFun Kids</Text>
              <Text style={styles.tagline}>Learn, Play, Count and Grow!</Text>
            </View>
          </PopIn>

          <SlideUp delay={100}>
            <MathyMascot
              size="large"
              mood="excited"
              message="Hi! I'm Mathy! Let's make maths super fun together! 🎉"
            />
          </SlideUp>

          <SlideUp delay={200}>
            <View style={styles.features}>
              <FeatureItem emoji="🎮" text="Exciting Math Games" />
              <FeatureItem emoji="⭐" text="Stars & Rewards" />
              <FeatureItem emoji="🦁" text="Your Friend Mathy" />
              <FeatureItem emoji="📈" text="Learn at Your Pace" />
            </View>
          </SlideUp>

          <SlideUp delay={350}>
            <View style={styles.buttons}>
              {hasChildren ? (
                <>
                  <FunButton
                    title="Continue Learning"
                    onPress={onContinue}
                    colors={[COLORS.accentGreen, '#388E3C']}
                    size="large"
                    icon="🚀"
                  />
                  <FunButton
                    title="Add New Child"
                    onPress={onGetStarted}
                    colors={[COLORS.secondary, COLORS.secondaryDark]}
                    size="medium"
                    style={{ marginTop: SPACING.md }}
                  />
                </>
              ) : (
                <FunButton
                  title="Get Started!"
                  onPress={onGetStarted}
                  colors={[COLORS.secondary, COLORS.secondaryDark]}
                  size="large"
                  icon="✨"
                />
              )}
            </View>
          </SlideUp>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const FeatureItem = ({ emoji, text }: { emoji: string; text: string }) => (
  <View style={styles.featureItem}>
    <Text style={styles.featureEmoji}>{emoji}</Text>
    <Text style={styles.featureText}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  content: {
    alignItems: 'center',
    gap: SPACING.lg,
  },
  logoArea: {
    alignItems: 'center',
  },
  logoEmoji: {
    fontSize: 64,
  },
  title: {
    fontSize: 40,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: FONTS.h4,
    color: COLORS.white,
    opacity: 0.9,
    fontWeight: '600',
    marginTop: 4,
  },
  features: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.md,
    width: '100%',
    gap: SPACING.sm,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  featureEmoji: {
    fontSize: 24,
  },
  featureText: {
    fontSize: FONTS.body,
    color: COLORS.white,
    fontWeight: '600',
  },
  buttons: {
    width: '100%',
    alignItems: 'center',
  },
});
