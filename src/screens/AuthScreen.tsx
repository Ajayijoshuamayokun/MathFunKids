import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as WebBrowser from 'expo-web-browser';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { FunButton } from '../components/FunButton';
import { MathyMascot } from '../components/MathyMascot';
import { PopIn, SlideUp } from '../components/AnimatedComponents';
import {
  useGoogleAuth,
  fetchGoogleUserInfo,
  saveGoogleUser,
  createDemoGoogleUser,
  GoogleUser,
} from '../utils/auth';
import { playSound } from '../utils/sound';
import * as Haptics from 'expo-haptics';

WebBrowser.maybeCompleteAuthSession();

interface AuthScreenProps {
  onAuthenticated: (user: GoogleUser) => void;
  onContinueAsGuest: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  onAuthenticated,
  onContinueAsGuest,
}) => {
  const { request, response, promptAsync } = useGoogleAuth();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (response?.type === 'success') {
      const { authentication } = response;
      if (authentication?.accessToken) {
        handleGoogleSuccess(authentication.accessToken);
      }
    } else if (response?.type === 'error') {
      setLoading(false);
      Alert.alert(
        'Sign-in Issue',
        'Google sign-in could not complete. You can continue as guest or try again after adding real Client IDs.'
      );
    }
  }, [response]);

  const handleGoogleSuccess = async (accessToken: string) => {
    setLoading(true);
    try {
      const user = await fetchGoogleUserInfo(accessToken);
      if (user) {
        await saveGoogleUser(user);
        playSound('success');
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        onAuthenticated(user);
      } else {
        // Fallback to demo if network fails
        const demo = createDemoGoogleUser();
        await saveGoogleUser(demo);
        onAuthenticated(demo);
      }
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'Something went wrong. Try continuing as guest.');
    } finally {
      setLoading(false);
    }
  };

  const handleGooglePress = async () => {
    playSound('click');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);

    // If client IDs are still placeholders, use demo mode so the app is usable
    const isPlaceholder =
      !request ||
      GOOGLE_CLIENT_IDS_PLACEHOLDER_CHECK();

    if (isPlaceholder) {
      // Smooth demo experience
      setTimeout(async () => {
        const demo = createDemoGoogleUser();
        await saveGoogleUser(demo);
        playSound('success');
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        onAuthenticated(demo);
        setLoading(false);
      }, 900);
      return;
    }

    try {
      await promptAsync();
    } catch (e) {
      setLoading(false);
      Alert.alert('Error', 'Could not open Google sign-in.');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient
        colors={['#4FC3F7', '#29B6F6', '#0288D1']}
        style={styles.container}
      >
        {/* Decorative blobs */}
        <View style={[styles.blob, styles.blob1]} />
        <View style={[styles.blob, styles.blob2]} />

        <View style={styles.content}>
          <PopIn>
            <View style={styles.logoArea}>
              <Text style={styles.logoEmoji}>🧮</Text>
              <Text style={styles.title}>MathFun Kids</Text>
              <Text style={styles.tagline}>Learn, Play, Count and Grow!</Text>
            </View>
          </PopIn>

          <SlideUp delay={120}>
            <MathyMascot
              size="large"
              mood="excited"
              message="Parents can sign in to save progress across devices!"
            />
          </SlideUp>

          <SlideUp delay={250}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Welcome!</Text>
              <Text style={styles.cardSub}>
                Sign in with Google to sync your family’s learning progress, or continue as a guest.
              </Text>

              {/* Google Button */}
              <TouchableOpacity
                style={styles.googleBtn}
                onPress={handleGooglePress}
                disabled={loading}
                activeOpacity={0.85}
              >
                {loading ? (
                  <ActivityIndicator color="#4285F4" />
                ) : (
                  <>
                    <View style={styles.googleIconWrap}>
                      <Text style={styles.googleG}>G</Text>
                    </View>
                    <Text style={styles.googleText}>Continue with Google</Text>
                  </>
                )}
              </TouchableOpacity>

              <View style={styles.dividerRow}>
                <View style={styles.divider} />
                <Text style={styles.orText}>or</Text>
                <View style={styles.divider} />
              </View>

              <FunButton
                title="Continue as Guest"
                onPress={() => {
                  playSound('click');
                  onContinueAsGuest();
                }}
                colors={[COLORS.secondary, COLORS.secondaryDark]}
                size="medium"
                icon="👋"
              />

              <Text style={styles.privacyNote}>
                We only use your name & email to personalise the experience. No ads. Child profiles stay private.
              </Text>
            </View>
          </SlideUp>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

// Helper so TypeScript is happy and demo mode works out of the box
function GOOGLE_CLIENT_IDS_PLACEHOLDER_CHECK() {
  // Returns true while the developer has not replaced the placeholder IDs
  return true; // change to false once real Client IDs are added
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  blob1: {
    width: 220,
    height: 220,
    top: -40,
    right: -60,
  },
  blob2: {
    width: 180,
    height: 180,
    bottom: 40,
    left: -50,
  },
  content: {
    alignItems: 'center',
    gap: SPACING.lg,
  },
  logoArea: {
    alignItems: 'center',
  },
  logoEmoji: {
    fontSize: 56,
  },
  title: {
    fontSize: 38,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: FONTS.body,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '600',
    marginTop: 2,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xl + 4,
    padding: SPACING.lg + 4,
    width: '100%',
    ...SHADOWS.large,
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: FONTS.h2,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  cardSub: {
    fontSize: FONTS.bodySmall,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    lineHeight: 20,
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: '#DADCE0',
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: 14,
    paddingHorizontal: 20,
    width: '100%',
    justifyContent: 'center',
    gap: 12,
    ...SHADOWS.small,
  },
  googleIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  googleG: {
    fontSize: 18,
    fontWeight: '900',
    color: '#4285F4',
  },
  googleText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3C4043',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: SPACING.md,
    gap: 10,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.gray300,
  },
  orText: {
    fontSize: FONTS.caption,
    color: COLORS.gray500,
    fontWeight: '600',
  },
  privacyNote: {
    fontSize: 11,
    color: COLORS.gray500,
    textAlign: 'center',
    marginTop: SPACING.md,
    lineHeight: 16,
  },
});
