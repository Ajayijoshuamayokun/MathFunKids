import { Audio } from 'expo-av';
import * as Speech from 'expo-speech';

// Free short sound effect URLs (public domain / royalty-free)
// In production these should be local assets for reliability & offline support.
const SOUNDS = {
  correct: 'https://actions.google.com/sounds/v1/cartoon/cartoon_boing.ogg',
  wrong: 'https://actions.google.com/sounds/v1/cartoon/cartoon_disappoint_trumpet.ogg',
  click: 'https://actions.google.com/sounds/v1/cartoon/pop.ogg',
  success: 'https://actions.google.com/sounds/v1/cartoon/congrats.ogg',
  star: 'https://actions.google.com/sounds/v1/cartoon/magic_chime.ogg',
  whoosh: 'https://actions.google.com/sounds/v1/cartoon/slide_whistle.ogg',
};

type SoundName = keyof typeof SOUNDS;

let isMuted = false;
const soundCache: Partial<Record<SoundName, Audio.Sound>> = {};

export const setMuted = (muted: boolean) => {
  isMuted = muted;
  if (muted) {
    Speech.stop();
  }
};

export const isSoundMuted = () => isMuted;

export const playSound = async (name: SoundName) => {
  if (isMuted) return;
  try {
    // Prefer cached
    if (soundCache[name]) {
      await soundCache[name]!.replayAsync();
      return;
    }
    const { sound } = await Audio.Sound.createAsync(
      { uri: SOUNDS[name] },
      { shouldPlay: true, volume: 0.7 }
    );
    soundCache[name] = sound;
    sound.setOnPlaybackStatusUpdate((status) => {
      if (status.isLoaded && status.didJustFinish) {
        // keep in cache for reuse
      }
    });
  } catch (e) {
    // Fallback silently – network or device may block remote audio
    console.log('Sound play failed', name, e);
  }
};

export const speak = (text: string, options?: { rate?: number; pitch?: number }) => {
  if (isMuted || !text) return;
  Speech.stop();
  Speech.speak(text, {
    language: 'en-US',
    pitch: options?.pitch ?? 1.15,
    rate: options?.rate ?? 0.92,
  });
};

export const stopSpeaking = () => {
  Speech.stop();
};

// Preload common sounds (call once on app start)
export const preloadSounds = async () => {
  try {
    await Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: false,
      shouldDuckAndroid: true,
    });
  } catch (e) {
    console.log('Audio mode setup failed', e);
  }
};
