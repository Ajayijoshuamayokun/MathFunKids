import React, { useRef } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  Animated,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import * as Haptics from 'expo-haptics';
import { playSound } from '../utils/sound';

interface FunButtonProps {
  title: string;
  onPress: () => void;
  colors?: string[];
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: string;
  sound?: boolean;
}

export const FunButton: React.FC<FunButtonProps> = ({
  title,
  onPress,
  colors = [COLORS.primary, COLORS.primaryDark],
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle,
  icon,
  sound = true,
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.94,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 40,
      bounciness: 8,
    }).start();
  };

  const handlePress = () => {
    if (!disabled && !loading) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      if (sound) playSound('click');
      onPress();
    }
  };

  const sizeStyles = {
    small: { paddingVertical: 12, paddingHorizontal: 22, fontSize: 15 },
    medium: { paddingVertical: 16, paddingHorizontal: 30, fontSize: 18 },
    large: { paddingVertical: 20, paddingHorizontal: 38, fontSize: 22 },
  };

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <TouchableOpacity
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        activeOpacity={1}
        style={[styles.container, disabled && styles.disabled]}
      >
        <LinearGradient
          colors={disabled ? [COLORS.gray400, COLORS.gray500] : colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.gradient,
            {
              paddingVertical: sizeStyles[size].paddingVertical,
              paddingHorizontal: sizeStyles[size].paddingHorizontal,
            },
          ]}
        >
          <View style={styles.highlight} />
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text
              style={[
                styles.text,
                { fontSize: sizeStyles[size].fontSize },
                textStyle,
              ]}
            >
              {icon ? `${icon}  ${title}` : title}
            </Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: BORDER_RADIUS.xl,
    ...SHADOWS.medium,
    overflow: 'hidden',
  },
  gradient: {
    borderRadius: BORDER_RADIUS.xl,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  highlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '45%',
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
  },
  text: {
    color: COLORS.white,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 0.4,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  disabled: {
    opacity: 0.55,
  },
});
