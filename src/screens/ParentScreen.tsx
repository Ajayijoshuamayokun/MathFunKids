import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { FunButton } from '../components/FunButton';
import { useApp } from '../context/AppContext';
import { getStageInfo } from '../constants/stages';

interface ParentScreenProps {
  onBack: () => void;
}

export const ParentScreen: React.FC<ParentScreenProps> = ({ onBack }) => {
  const {
    isParentAuthenticated,
    setParentAuthenticated,
    verifyParentPin,
    children,
    currentChild,
    parentSettings,
  } = useApp();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (verifyParentPin(pin)) {
      setParentAuthenticated(true);
      setError('');
      setPin('');
    } else {
      setError('Incorrect PIN. Default is 1234');
    }
  };

  if (!isParentAuthenticated) {
    return (
      <SafeAreaView style={styles.safe}>
        <LinearGradient colors={['#ECEFF1', '#CFD8DC']} style={styles.container}>
          <Text style={styles.title}>Parent / Teacher Area</Text>
          <Text style={styles.subtitle}>Enter PIN to continue</Text>
          <TextInput
            style={styles.pinInput}
            value={pin}
            onChangeText={setPin}
            keyboardType="number-pad"
            maxLength={6}
            secureTextEntry
            placeholder="••••"
            placeholderTextColor={COLORS.gray400}
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <FunButton title="Unlock" onPress={handleLogin} colors={[COLORS.primary, COLORS.primaryDark]} />
          <FunButton
            title="Back to Kids"
            onPress={onBack}
            colors={[COLORS.gray500, COLORS.gray600]}
            size="small"
            style={{ marginTop: SPACING.md }}
          />
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={['#E3F2FD', '#BBDEFB']} style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Parent Dashboard</Text>
          <TouchableOpacity onPress={() => { setParentAuthenticated(false); onBack(); }}>
            <Text style={styles.logout}>Logout</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.sectionTitle}>Children Profiles</Text>
          {children.map((child) => {
            const stage = getStageInfo(child.stage);
            const accuracy =
              child.totalQuestionsAnswered > 0
                ? Math.round((child.correctAnswers / child.totalQuestionsAnswered) * 100)
                : 0;
            return (
              <View key={child.id} style={styles.childCard}>
                <Text style={styles.childAvatar}>{child.avatar}</Text>
                <View style={styles.childInfo}>
                  <Text style={styles.childName}>{child.name}</Text>
                  <Text style={styles.childMeta}>
                    Age {child.age} • {stage.name}
                  </Text>
                  <Text style={styles.childStats}>
                    ⭐ {child.stars}   🪙 {child.coins}   🔥 {child.streak} days
                  </Text>
                  <Text style={styles.childStats}>
                    Questions: {child.totalQuestionsAnswered} • Accuracy: {accuracy}%
                  </Text>
                </View>
              </View>
            );
          })}

          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.settingsCard}>
            <Text style={styles.settingLabel}>Daily learning limit</Text>
            <Text style={styles.settingValue}>{parentSettings.dailyLimitMinutes} minutes</Text>
            <Text style={styles.settingNote}>
              (Full controls & reports coming in Phase 3)
            </Text>
          </View>

          <FunButton
            title="Back to Kids Area"
            onPress={onBack}
            colors={[COLORS.secondary, COLORS.secondaryDark]}
            style={{ marginTop: SPACING.lg }}
          />
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flex: 1,
    padding: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: FONTS.h2,
    fontWeight: '800',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONTS.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  pinInput: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    fontSize: 32,
    textAlign: 'center',
    letterSpacing: 12,
    marginBottom: SPACING.md,
    ...SHADOWS.small,
  },
  error: {
    color: COLORS.error,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  logout: {
    color: COLORS.primaryDark,
    fontWeight: '700',
  },
  scroll: {
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: FONTS.h3,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  childCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    ...SHADOWS.small,
    gap: SPACING.md,
  },
  childAvatar: {
    fontSize: 40,
  },
  childInfo: {
    flex: 1,
  },
  childName: {
    fontSize: FONTS.h4,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  childMeta: {
    fontSize: FONTS.bodySmall,
    color: COLORS.textSecondary,
  },
  childStats: {
    fontSize: FONTS.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  settingsCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    ...SHADOWS.small,
  },
  settingLabel: {
    fontSize: FONTS.body,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  settingValue: {
    fontSize: FONTS.h3,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  settingNote: {
    fontSize: FONTS.caption,
    color: COLORS.gray500,
    marginTop: 4,
  },
});
