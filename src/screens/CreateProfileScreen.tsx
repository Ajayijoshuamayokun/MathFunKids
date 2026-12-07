import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { FunButton } from '../components/FunButton';
import { MathyMascot } from '../components/MathyMascot';
import { useApp } from '../context/AppContext';
import { getStageByAge, getStageInfo } from '../constants/stages';

const AVATARS = ['🦁', '🐘', '🦒', '🐼', '🦊', '🐨', '🐯', '🐰', '🐸', '🐵', '🦄', '🐲', '🐱', '🐶', '🐷', '🐮'];

interface CreateProfileScreenProps {
  onComplete: () => void;
  onBack: () => void;
}

export const CreateProfileScreen: React.FC<CreateProfileScreenProps> = ({
  onComplete,
  onBack,
}) => {
  const { addChild } = useApp();
  const [name, setName] = useState('');
  const [age, setAge] = useState(5);
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [loading, setLoading] = useState(false);

  const stage = getStageByAge(age);
  const stageInfo = getStageInfo(stage);

  const handleCreate = async () => {
    if (!name.trim()) return;
    setLoading(true);
    try {
      await addChild(name.trim(), age, avatar);
      onComplete();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={[COLORS.primary, '#29B6F6']} style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
            <TouchableOpacity onPress={onBack} style={styles.backBtn}>
              <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>

            <MathyMascot size="medium" mood="happy" message="Tell me about yourself!" />

            <View style={styles.card}>
              <Text style={styles.label}>What's your name?</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Enter name"
                placeholderTextColor={COLORS.gray400}
                maxLength={20}
                autoCapitalize="words"
              />

              <Text style={styles.label}>How old are you?</Text>
              <View style={styles.ageRow}>
                {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((a) => (
                  <TouchableOpacity
                    key={a}
                    style={[styles.ageBtn, age === a && styles.ageBtnActive]}
                    onPress={() => setAge(a)}
                  >
                    <Text style={[styles.ageText, age === a && styles.ageTextActive]}>{a}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.stageHint}>
                Learning Stage: <Text style={{ fontWeight: '800', color: stageInfo.color }}>{stageInfo.name}</Text>
                {' '}({stageInfo.ageRange})
              </Text>

              <Text style={styles.label}>Pick your avatar!</Text>
              <View style={styles.avatarGrid}>
                {AVATARS.map((a) => (
                  <TouchableOpacity
                    key={a}
                    style={[styles.avatarBtn, avatar === a && styles.avatarBtnActive]}
                    onPress={() => setAvatar(a)}
                  >
                    <Text style={styles.avatarEmoji}>{a}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <FunButton
                title="Start Learning!"
                onPress={handleCreate}
                disabled={!name.trim()}
                loading={loading}
                colors={[COLORS.accentGreen, '#388E3C']}
                size="large"
                style={{ marginTop: SPACING.lg }}
              />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flex: 1 },
  scroll: {
    padding: SPACING.lg,
    paddingBottom: 40,
  },
  backBtn: {
    marginBottom: SPACING.md,
  },
  backText: {
    color: COLORS.white,
    fontSize: FONTS.body,
    fontWeight: '600',
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.lg,
    marginTop: SPACING.md,
    ...SHADOWS.large,
  },
  label: {
    fontSize: FONTS.h4,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    marginTop: SPACING.md,
  },
  input: {
    backgroundColor: COLORS.gray100,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    fontSize: FONTS.h3,
    fontWeight: '600',
    color: COLORS.textPrimary,
    borderWidth: 2,
    borderColor: COLORS.gray200,
  },
  ageRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  ageBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.gray200,
  },
  ageBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primaryDark,
  },
  ageText: {
    fontSize: FONTS.body,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  ageTextActive: {
    color: COLORS.white,
  },
  stageHint: {
    marginTop: SPACING.sm,
    fontSize: FONTS.bodySmall,
    color: COLORS.textSecondary,
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  avatarBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'transparent',
  },
  avatarBtnActive: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accent + '40',
  },
  avatarEmoji: {
    fontSize: 28,
  },
});
