import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './src/context/AppContext';
import { WelcomeScreen } from './src/screens/WelcomeScreen';
import { CreateProfileScreen } from './src/screens/CreateProfileScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { GamesMenuScreen } from './src/screens/GamesMenuScreen';
import { GameScreen } from './src/components/GameScreen';
import { ResultsScreen } from './src/screens/ResultsScreen';
import { ParentScreen } from './src/screens/ParentScreen';
import { AchievementsScreen } from './src/screens/AchievementsScreen';
import { AuthScreen } from './src/screens/AuthScreen';
import { generateQuestionsForGame } from './src/utils/questionGenerator';
import { Question, GameResult, GameType } from './src/types';
import { COLORS } from './src/constants/theme';
import { GoogleUser } from './src/utils/auth';

type Screen =
  | 'auth'
  | 'welcome'
  | 'create-profile'
  | 'home'
  | 'games-menu'
  | 'game'
  | 'results'
  | 'topics'
  | 'daily'
  | 'achievements'
  | 'parent';

const GAME_COLORS: Record<string, string[]> = {
  'number-hunter': ['#4FC3F7', '#0288D1'],
  counting: ['#66BB6A', '#388E3C'],
  'shape-explorer': ['#AB47BC', '#7B1FA2'],
  'big-small': ['#FF7043', '#E64A19'],
  'fruit-addition': ['#FFA726', '#F57C00'],
  'take-away': ['#EF5350', '#C62828'],
  'missing-number': ['#26A69A', '#00695C'],
  'multiplication-race': ['#7E57C2', '#5E35B1'],
  'colour-count': ['#EC407A', '#C2185B'],
  sharing: ['#26C6DA', '#00ACC1'],
  'fraction-pizza': ['#FF7043', '#D84315'],
  shopping: ['#66BB6A', '#2E7D32'],
  'time-challenge': ['#5C6BC0', '#3949AB'],
  'geometry-builder': ['#8D6E63', '#5D4037'],
};

const GAME_TITLES: Record<string, string> = {
  'number-hunter': 'Number Hunter',
  counting: 'Count the Fruits',
  'shape-explorer': 'Shape Explorer',
  'big-small': 'Big & Small',
  'fruit-addition': 'Fruit Addition',
  'take-away': 'Take Away Adventure',
  'missing-number': 'Missing Number',
  'multiplication-race': 'Multiplication Race',
  'colour-count': 'Colour & Count',
  sharing: 'Sharing Is Caring',
  'fraction-pizza': 'Fraction Pizza',
  shopping: 'Shopping Adventure',
  'time-challenge': 'Time Challenge',
  'geometry-builder': 'Geometry Builder',
};

function AppNavigator() {
  const { isLoading, currentChild, children, googleUser, setGoogleUser } = useApp();
  const [screen, setScreen] = useState<Screen>('auth');
  const [currentGame, setCurrentGame] = useState<GameType | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [lastResult, setLastResult] = useState<GameResult | null>(null);
  const [hasChosenAuth, setHasChosenAuth] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      if (googleUser || hasChosenAuth) {
        if (currentChild) {
          setScreen('home');
        } else {
          setScreen('welcome');
        }
      } else {
        setScreen('auth');
      }
    }
  }, [isLoading, currentChild, googleUser, hasChosenAuth]);

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  const startGame = (gameId: GameType) => {
    if (!currentChild) return;
    const qs = generateQuestionsForGame(gameId, currentChild.stage, 5);
    setQuestions(qs);
    setCurrentGame(gameId);
    setScreen('game');
  };

  const handleGameComplete = (result: GameResult) => {
    setLastResult(result);
    setScreen('results');
  };

  const playAgain = () => {
    if (currentGame) {
      startGame(currentGame);
    }
  };

  const handleGoogleAuth = (user: GoogleUser) => {
    setGoogleUser(user);
    setHasChosenAuth(true);
    if (currentChild) {
      setScreen('home');
    } else {
      setScreen('welcome');
    }
  };

  const handleGuest = () => {
    setHasChosenAuth(true);
    setScreen('welcome');
  };

  switch (screen) {
    case 'auth':
      return (
        <AuthScreen
          onAuthenticated={handleGoogleAuth}
          onContinueAsGuest={handleGuest}
        />
      );

    case 'welcome':
      return (
        <WelcomeScreen
          hasChildren={children.length > 0}
          onGetStarted={() => setScreen('create-profile')}
          onContinue={() => setScreen('home')}
        />
      );

    case 'create-profile':
      return (
        <CreateProfileScreen
          onComplete={() => setScreen('home')}
          onBack={() => setScreen(children.length > 0 ? 'home' : 'welcome')}
        />
      );

    case 'home':
      return (
        <HomeScreen
          onPlayGames={() => setScreen('games-menu')}
          onTopics={() => setScreen('games-menu')}
          onDailyChallenge={() => {
            const stage = currentChild?.stage;
            const dailyPool: GameType[] =
              stage === 'creche'
                ? ['number-hunter', 'counting', 'shape-explorer', 'big-small']
                : stage === 'nursery'
                ? ['fruit-addition', 'take-away', 'missing-number', 'shape-explorer']
                : ['multiplication-race', 'sharing', 'fraction-pizza', 'shopping', 'time-challenge'];
            const pick = dailyPool[Math.floor(Math.random() * dailyPool.length)];
            startGame(pick);
          }}
          onAchievements={() => setScreen('achievements')}
          onParentDashboard={() => setScreen('parent')}
          onSwitchProfile={() => setScreen('create-profile')}
        />
      );

    case 'achievements':
      return <AchievementsScreen onBack={() => setScreen('home')} />;

    case 'parent':
      return <ParentScreen onBack={() => setScreen('home')} />;

    case 'games-menu':
      return (
        <GamesMenuScreen
          onSelectGame={startGame}
          onBack={() => setScreen('home')}
        />
      );

    case 'game':
      if (!currentGame || questions.length === 0) {
        setScreen('games-menu');
        return null;
      }
      return (
        <GameScreen
          questions={questions}
          gameTitle={GAME_TITLES[currentGame] || 'Math Game'}
          gameColor={GAME_COLORS[currentGame] || [COLORS.primary, COLORS.primaryDark]}
          topicId={currentGame}
          onComplete={handleGameComplete}
          onExit={() => setScreen('games-menu')}
        />
      );

    case 'results':
      if (!lastResult) {
        setScreen('home');
        return null;
      }
      return (
        <ResultsScreen
          result={lastResult}
          onPlayAgain={playAgain}
          onHome={() => setScreen('home')}
        />
      );

    default:
      return (
        <AuthScreen
          onAuthenticated={handleGoogleAuth}
          onContinueAsGuest={handleGuest}
        />
      );
  }
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <AppProvider>
        <AppNavigator />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
});
