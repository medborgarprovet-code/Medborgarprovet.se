import { colors } from './colors';
import { spacing } from './spacing';
import { typography } from './typography';

export { colors, spacing, typography };

export const theme = {
  colors,
  spacing,
  typography,

  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
    full: 9999,
  },

  shadow: {
    sm: {
      shadowColor: '#1B6EC2',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 6,
      elevation: 2,
    },
    md: {
      shadowColor: '#1B6EC2',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.1,
      shadowRadius: 16,
      elevation: 4,
    },
    lg: {
      shadowColor: '#1B6EC2',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.14,
      shadowRadius: 28,
      elevation: 8,
    },
    hero: {
      shadowColor: '#155A9E',
      shadowOffset: { width: 0, height: 16 },
      shadowOpacity: 0.28,
      shadowRadius: 32,
      elevation: 12,
    },
    button: {
      shadowColor: '#1B6EC2',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.32,
      shadowRadius: 14,
      elevation: 6,
    },
    gold: {
      shadowColor: '#F5C518',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.45,
      shadowRadius: 14,
      elevation: 8,
    },
    sheet: {
      shadowColor: '#001A33',
      shadowOffset: { width: 0, height: -12 },
      shadowOpacity: 0.18,
      shadowRadius: 32,
      elevation: 24,
    },
    tabBar: {
      shadowColor: '#001A33',
      shadowOffset: { width: 0, height: -6 },
      shadowOpacity: 0.1,
      shadowRadius: 16,
      elevation: 20,
    },
    accent: {
      shadowColor: '#F5C518',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.35,
      shadowRadius: 16,
      elevation: 8,
    },
  },

  brandGradient: ['#005EB8', '#005EB8', '#004E9A'] as const,
} as const;

export type Theme = typeof theme;
