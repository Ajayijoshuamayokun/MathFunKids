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
import { LearningStage } from '../constants/stages';
import { GameType } from '../types';
import { SlideUp } from '../components/AnimatedComponents';

interface GameItem {
  id: GameType;
  name: string;
  description: string;
  emoji: string;
  colors: string[];
  stages: LearningStage[];
}

const ALL_GAMES: GameItem[] = [
  {
    id: 'number-hunter',
    name: 'Number Hunter',
    description: 'Find and collect the right numbers!',
    emoji: '🔢',
    colors: ['#4FC3F7', '#0288D1'],
    stages: ['creche', 'nursery'],
  },
  {
    id: 'counting',
    name: 'Count the Fruits',
    description: 'Count colourful fruits and objects',
    emoji: '🍎',
    colors: ['#66BB6A', '#388E3C'],
    stages: ['creche', 'nursery'],
  },
  {
    id: 'shape-explorer',
    name: 'Shape Explorer',
    description: 'Discover circles, squares & more!',
    emoji: '🔺',
    colors: ['#AB47BC', '#7B1FA2'],
    stages: ['creche', 'nursery', 'primary1-3'],
  },
  {
    id: 'big-small',
    name: 'Big & Small',
    description: 'Find which is bigger or smaller',
    emoji: '📏',
    colors: ['#FF7043', '#E64A19'],
    stages: ['creche'],
  },
  {
    id: 'fruit-addition',
    name: 'Fruit Addition',
    description: 'Add fruits together – yummy maths!',
    emoji: '🍌',
    colors: ['#FFA726', '#F57C00'],
    stages: ['nursery', 'primary1-3', 'primary4-6'],
  },
  {
    id: 'take-away',
    name: 'Take Away Adventure',
    description: 'Remove objects to learn subtraction',
    emoji: '🍉',
    colors: ['#EF5350', '#C62828'],
    stages: ['nursery', 'primary1-3', 'primary4-6'],
  },
  {
    id: 'missing-number',
    name: 'Missing Number',
    description: 'Find the number that disappeared!',
    emoji: '❓',
    colors: ['#26A69A', '#00695C'],
    stages: ['nursery', 'primary1-3'],
  },
  {
    id: 'multiplication-race',
    name: 'Multiplication Race',
    description: 'Race to solve times tables!',
    emoji: '🏎️',
    colors: ['#7E57C2', '#5E35B1'],
    stages: ['primary1-3', 'primary4-6'],
  },
  {
    id: 'colour-count',
    name: 'Colour & Count',
    description: 'Count objects of different colours',
    emoji: '🎨',
    colors: ['#EC407A', '#C2185B'],
    stages: ['creche', 'nursery'],
  },
  // Phase 2 games
  {
    id: 'sharing',
    name: 'Sharing Is Caring',
    description: 'Divide objects equally among friends',
    emoji: '🤝',
    colors: ['#26C6DA', '#00ACC1'],
    stages: ['primary1-3', 'primary4-6'],
  },
  {
    id: 'fraction-pizza',
    name: 'Fraction Pizza',
    description: 'Learn fractions by sharing pizza!',
    emoji: '🍕',
    colors: ['#FF7043', '#D84315'],
    stages: ['primary1-3', 'primary4-6'],
  },
  {
    id: 'shopping',
    name: 'Shopping Adventure',
    description: 'Buy items and count your Naira ₦',
    emoji: '🛒',
    colors: ['#66BB6A', '#2E7D32'],
    stages: ['primary1-3', 'primary4-6'],
  },
  {
    id: 'time-challenge',
    name: 'Time Challenge',
    description: 'Read clocks and learn about time',
    emoji: '🕒',
    colors: ['#5C6BC0', '#3949AB'],
    stages: ['primary1-3', 'primary4-6'],
  },
  {
    id: 'geometry-builder',
    name: 'Geometry Builder',
    description: 'Explore sides and shapes',
    emoji: '📐',
    colors: ['#8D6E63', '#5D4037'],
    stages: ['nursery', 'primary1-3', 'primary4-6'],
  },
];

interface GamesMenuScreenProps {
  onSelectGame: (gameId: GameType) => void;
  onBack: () => void;
}

export const GamesMenuScreen: React.FC<GamesMenuScreenProps> = ({
  onSelectGame,
  onBack,
}) => {
  const { currentChild } = useApp();
  if (!currentChild) return null;

  const availableGames = ALL_GAMES.filter((g) =>
    g.stages.includes(currentChild.stage)
  );

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={['#E8F5E9', '#C8E6C9']} style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Choose a Game!</Text>
          <View style={{ width: 60 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Text style={styles.subtitle}>
            Games perfect for {currentChild.name}'s level ({availableGames.length} available)
          </Text>

          {availableGames.map((game, index) => (
            <SlideUp key={game.id} delay={index * 40}>
              <TouchableOpacity
                style={styles.gameCard}
                onPress={() => onSelectGame(game.id)}
                activeOpacity={0.85}
              >
                <LinearGradient
                  colors={game.colors}
                  style={styles.gameGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Text style={styles.gameEmoji}>{game.emoji}</Text>
                  <View style={styles.gameInfo}>
                    <Text style={styles.gameName}>{game.name}</Text>
                    <Text style={styles.gameDesc}>{game.description}</Text>
                  </View>
                  <Text style={styles.playArrow}>▶</Text>
                </LinearGradient>
              </TouchableOpacity>
            </SlideUp>
          ))}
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
  backBtn: {
    padding: SPACING.sm,
  },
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
  subtitle: {
    fontSize: FONTS.body,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  gameCard: {
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    marginBottom: SPACING.md,
    ...SHADOWS.medium,
  },
  gameGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    gap: SPACING.md,
  },
  gameEmoji: {
    fontSize: 40,
  },
  gameInfo: {
    flex: 1,
  },
  gameName: {
    fontSize: FONTS.h4,
    fontWeight: '800',
    color: COLORS.white,
  },
  gameDesc: {
    fontSize: FONTS.caption,
    color: 'rgba(255,255,255,0.85)',
  },
  playArrow: {
    fontSize: 24,
    color: COLORS.white,
  },
});
