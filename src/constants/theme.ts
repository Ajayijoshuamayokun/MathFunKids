export const COLORS = {
  // Primary palette - bright, cheerful for kids
  primary: '#4FC3F7',      // Sky blue
  primaryDark: '#0288D1',
  primaryLight: '#B3E5FC',
  secondary: '#FF7043',    // Coral orange
  secondaryDark: '#E64A19',
  accent: '#FFD54F',       // Sunny yellow
  accentGreen: '#66BB6A',  // Fresh green
  accentPurple: '#AB47BC', // Fun purple
  accentPink: '#EC407A',   // Pink
  
  // Backgrounds
  background: '#E3F2FD',
  backgroundLight: '#FFFFFF',
  backgroundCard: '#FFFFFF',
  backgroundGradientStart: '#4FC3F7',
  backgroundGradientEnd: '#81D4FA',
  
  // Text
  textPrimary: '#212121',
  textSecondary: '#616161',
  textLight: '#FFFFFF',
  textMuted: '#9E9E9E',
  
  // Feedback
  success: '#4CAF50',
  error: '#EF5350',
  warning: '#FFA726',
  info: '#29B6F6',
  
  // Rewards
  star: '#FFD700',
  coin: '#FFA000',
  diamond: '#00BCD4',
  
  // Stage colors
  creche: '#FF8A65',
  nursery: '#4DB6AC',
  primary1to3: '#7E57C2',
  primary4to6: '#42A5F5',
  
  // Neutrals
  white: '#FFFFFF',
  black: '#000000',
  gray100: '#F5F5F5',
  gray200: '#EEEEEE',
  gray300: '#E0E0E0',
  gray400: '#BDBDBD',
  gray500: '#9E9E9E',
  gray600: '#757575',
  gray700: '#616161',
  gray800: '#424242',
  gray900: '#212121',
  
  // Overlay
  overlay: 'rgba(0,0,0,0.4)',
  shadow: 'rgba(0,0,0,0.15)',
};

export const FONTS = {
  // Child-friendly sizes
  h1: 32,
  h2: 26,
  h3: 22,
  h4: 18,
  body: 16,
  bodySmall: 14,
  caption: 12,
  button: 18,
  numberLarge: 48,
  numberHuge: 64,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  full: 999,
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 12,
  },
};
