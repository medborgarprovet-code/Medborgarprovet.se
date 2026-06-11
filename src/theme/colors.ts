export const colors = {
  primary: '#1B6EC2',
  primaryDark: '#155A9E',
  primaryLight: '#E8F2FB',
  /** Exact match to logo.png background */
  brandBlue: '#005EB8',
  /** Exact match to logo yellow */
  brandYellow: '#FFCD00',
  accent: '#FFCD00',
  accentDark: '#D4A910',
  accentLight: '#FEF9E7',

  background: '#FAFBFC',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',

  text: '#1A1D21',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  textInverse: '#FFFFFF',

  border: '#E5E7EB',
  borderLight: '#F3F4F6',

  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',

  overlay: 'rgba(26, 29, 33, 0.4)',
} as const;

export type ColorName = keyof typeof colors;
