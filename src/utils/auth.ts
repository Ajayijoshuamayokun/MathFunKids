import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { makeRedirectUri } from 'expo-auth-session';

// Complete the auth session for web / Expo Go
WebBrowser.maybeCompleteAuthSession();

const USER_KEY = '@mathfun_google_user';

export interface GoogleUser {
  id: string;
  name: string;
  email: string;
  picture?: string;
  idToken?: string;
}

// ⚠️ Replace these with your real Google OAuth Client IDs from Google Cloud Console
// https://console.cloud.google.com/apis/credentials
// Create OAuth 2.0 Client IDs for:
// - Web application (for Expo Go / web)
// - iOS
// - Android
export const GOOGLE_CLIENT_IDS = {
  // Expo Go / development (Web client)
  expoClientId: 'YOUR_EXPO_CLIENT_ID.apps.googleusercontent.com',
  // Production
  iosClientId: 'YOUR_IOS_CLIENT_ID.apps.googleusercontent.com',
  androidClientId: 'YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com',
  webClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com',
};

export const useGoogleAuth = () => {
  const [request, response, promptAsync] = Google.useAuthRequest({
    expoClientId: GOOGLE_CLIENT_IDS.expoClientId,
    iosClientId: GOOGLE_CLIENT_IDS.iosClientId,
    androidClientId: GOOGLE_CLIENT_IDS.androidClientId,
    webClientId: GOOGLE_CLIENT_IDS.webClientId,
    scopes: ['profile', 'email'],
  });

  return { request, response, promptAsync };
};

export const fetchGoogleUserInfo = async (accessToken: string): Promise<GoogleUser | null> => {
  try {
    const res = await fetch('https://www.googleapis.com/userinfo/v2/me', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return {
      id: data.id,
      name: data.name,
      email: data.email,
      picture: data.picture,
    };
  } catch (e) {
    console.error('Failed to fetch Google user info', e);
    return null;
  }
};

export const saveGoogleUser = async (user: GoogleUser) => {
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const loadGoogleUser = async (): Promise<GoogleUser | null> => {
  try {
    const raw = await AsyncStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const clearGoogleUser = async () => {
  await AsyncStorage.removeItem(USER_KEY);
};

// Demo / offline mode – creates a fake Google-like user so the flow works without real credentials
export const createDemoGoogleUser = (): GoogleUser => ({
  id: 'demo-' + Date.now(),
  name: 'Demo Parent',
  email: 'demo@mathfunkids.app',
  picture: undefined,
});
