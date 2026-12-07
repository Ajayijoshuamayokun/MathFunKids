import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ChildProfile, ParentSettings, GameResult } from '../types';
import { LearningStage, getStageByAge } from '../constants/stages';
import { setMuted, preloadSounds } from '../utils/sound';
import { GoogleUser, loadGoogleUser, clearGoogleUser } from '../utils/auth';

interface AppContextType {
  // Child profiles
  children: ChildProfile[];
  currentChild: ChildProfile | null;
  setCurrentChild: (child: ChildProfile | null) => void;
  addChild: (name: string, age: number, avatar: string) => Promise<ChildProfile>;
  updateChild: (id: string, updates: Partial<ChildProfile>) => Promise<void>;
  deleteChild: (id: string) => Promise<void>;
  
  // Progress
  addReward: (stars: number, coins: number, diamonds?: number) => Promise<void>;
  recordGameResult: (topicId: string, result: GameResult) => Promise<void>;
  
  // Parent / Auth
  parentSettings: ParentSettings;
  updateParentSettings: (settings: Partial<ParentSettings>) => Promise<void>;
  isParentAuthenticated: boolean;
  setParentAuthenticated: (value: boolean) => void;
  verifyParentPin: (pin: string) => boolean;
  googleUser: GoogleUser | null;
  setGoogleUser: (user: GoogleUser | null) => void;
  signOutGoogle: () => Promise<void>;
  
  // App state
  isLoading: boolean;
  soundMuted: boolean;
  toggleSound: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  CHILDREN: '@mathfun_children',
  CURRENT_CHILD: '@mathfun_current_child',
  PARENT_SETTINGS: '@mathfun_parent_settings',
  SOUND_MUTED: '@mathfun_sound_muted',
};

const DEFAULT_PARENT_SETTINGS: ParentSettings = {
  pin: '1234',
  dailyLimitMinutes: 60,
  notificationsEnabled: true,
};

const AVATARS = ['🦁', '🐘', '🦒', '🐼', '🦊', '🐨', '🐯', '🐰', '🐸', '🐵', '🦄', '🐲'];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children: reactChildren }) => {
  const [children, setChildren] = useState<ChildProfile[]>([]);
  const [currentChild, setCurrentChildState] = useState<ChildProfile | null>(null);
  const [parentSettings, setParentSettings] = useState<ParentSettings>(DEFAULT_PARENT_SETTINGS);
  const [isParentAuthenticated, setParentAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [soundMuted, setSoundMuted] = useState(false);
  const [googleUser, setGoogleUserState] = useState<GoogleUser | null>(null);

  // Load data on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [childrenData, currentId, settingsData, mutedData] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.CHILDREN),
        AsyncStorage.getItem(STORAGE_KEYS.CURRENT_CHILD),
        AsyncStorage.getItem(STORAGE_KEYS.PARENT_SETTINGS),
        AsyncStorage.getItem(STORAGE_KEYS.SOUND_MUTED),
      ]);

      if (childrenData) {
        const parsed: ChildProfile[] = JSON.parse(childrenData);
        setChildren(parsed);
        if (currentId) {
          const current = parsed.find((c) => c.id === currentId) || null;
          setCurrentChildState(current);
        }
      }

      if (settingsData) {
        setParentSettings(JSON.parse(settingsData));
      }

      if (mutedData) {
        const muted = JSON.parse(mutedData);
        setSoundMuted(muted);
        setMuted(muted);
      }

      // Load Google user if previously signed in
      const gUser = await loadGoogleUser();
      if (gUser) setGoogleUserState(gUser);

      // Preload audio
      preloadSounds();
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const setGoogleUser = (user: GoogleUser | null) => {
    setGoogleUserState(user);
  };

  const signOutGoogle = async () => {
    await clearGoogleUser();
    setGoogleUserState(null);
  };

  const saveChildren = async (updated: ChildProfile[]) => {
    setChildren(updated);
    await AsyncStorage.setItem(STORAGE_KEYS.CHILDREN, JSON.stringify(updated));
  };

  const setCurrentChild = async (child: ChildProfile | null) => {
    setCurrentChildState(child);
    if (child) {
      await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_CHILD, child.id);
    } else {
      await AsyncStorage.removeItem(STORAGE_KEYS.CURRENT_CHILD);
    }
  };

  const addChild = async (name: string, age: number, avatar: string): Promise<ChildProfile> => {
    const newChild: ChildProfile = {
      id: Date.now().toString(),
      name: name.trim(),
      age,
      stage: getStageByAge(age),
      avatar: avatar || AVATARS[Math.floor(Math.random() * AVATARS.length)],
      stars: 0,
      coins: 0,
      diamonds: 0,
      streak: 0,
      lastPlayed: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      totalQuestionsAnswered: 0,
      correctAnswers: 0,
      badges: [],
      unlockedCharacters: ['mathy'],
      progress: {},
    };

    const updated = [...children, newChild];
    await saveChildren(updated);
    await setCurrentChild(newChild);
    return newChild;
  };

  const updateChild = async (id: string, updates: Partial<ChildProfile>) => {
    const updated = children.map((c) =>
      c.id === id ? { ...c, ...updates, lastPlayed: new Date().toISOString() } : c
    );
    await saveChildren(updated);
    if (currentChild?.id === id) {
      const refreshed = updated.find((c) => c.id === id) || null;
      setCurrentChildState(refreshed);
    }
  };

  const deleteChild = async (id: string) => {
    const updated = children.filter((c) => c.id !== id);
    await saveChildren(updated);
    if (currentChild?.id === id) {
      await setCurrentChild(updated[0] || null);
    }
  };

  const addReward = async (stars: number, coins: number, diamonds: number = 0) => {
    if (!currentChild) return;
    await updateChild(currentChild.id, {
      stars: currentChild.stars + stars,
      coins: currentChild.coins + coins,
      diamonds: currentChild.diamonds + diamonds,
    });
  };

  const recordGameResult = async (topicId: string, result: GameResult) => {
    if (!currentChild) return;

    const existing = currentChild.progress[topicId] || {
      topicId,
      completed: 0,
      total: 0,
      highScore: 0,
      lastPlayed: new Date().toISOString(),
      difficulty: 'easy' as const,
      mastery: 0,
    };

    const newMastery = Math.min(
      100,
      existing.mastery + Math.round((result.score / result.total) * 10)
    );

    const updatedProgress = {
      ...currentChild.progress,
      [topicId]: {
        ...existing,
        completed: existing.completed + 1,
        total: existing.total + result.total,
        highScore: Math.max(existing.highScore, result.score),
        lastPlayed: new Date().toISOString(),
        mastery: newMastery,
      },
    };

    // Simple badge awards
    const newBadges = [...currentChild.badges];
    const addBadge = (id: string) => {
      if (!newBadges.includes(id)) newBadges.push(id);
    };
    if (result.score === result.total) addBadge('perfect-score');
    if (result.starsEarned >= 3) addBadge('star-collector');
    if (currentChild.streak + 1 >= 3) addBadge('on-fire');
    if (currentChild.totalQuestionsAnswered + result.total >= 50) addBadge('curious-mind');
    if (Object.keys(updatedProgress).length >= 5) addBadge('explorer');
    if (topicId === 'fraction-pizza' && result.score >= 3) addBadge('pizza-master');
    if (topicId === 'shopping' && result.score >= 3) addBadge('smart-shopper');
    if (topicId === 'sharing' && result.score >= 3) addBadge('kind-sharer');

    await updateChild(currentChild.id, {
      progress: updatedProgress,
      totalQuestionsAnswered: currentChild.totalQuestionsAnswered + result.total,
      correctAnswers: currentChild.correctAnswers + result.score,
      stars: currentChild.stars + result.starsEarned,
      coins: currentChild.coins + result.coinsEarned,
      streak: currentChild.streak + 1,
      badges: newBadges,
    });
  };

  const updateParentSettings = async (settings: Partial<ParentSettings>) => {
    const updated = { ...parentSettings, ...settings };
    setParentSettings(updated);
    await AsyncStorage.setItem(STORAGE_KEYS.PARENT_SETTINGS, JSON.stringify(updated));
  };

  const verifyParentPin = (pin: string) => {
    return pin === parentSettings.pin;
  };

  const toggleSound = async () => {
    const newValue = !soundMuted;
    setSoundMuted(newValue);
    setMuted(newValue);
    await AsyncStorage.setItem(STORAGE_KEYS.SOUND_MUTED, JSON.stringify(newValue));
  };

  return (
    <AppContext.Provider
      value={{
        children,
        currentChild,
        setCurrentChild,
        addChild,
        updateChild,
        deleteChild,
        addReward,
        recordGameResult,
        parentSettings,
        updateParentSettings,
        isParentAuthenticated,
        setParentAuthenticated,
        verifyParentPin,
        googleUser,
        setGoogleUser,
        signOutGoogle,
        isLoading,
        soundMuted,
        toggleSound,
      }}
    >
      {reactChildren}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
