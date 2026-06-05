export const palette = {
  bg: '#F4EFE7',
  surface: '#FBF8F2',
  surfaceHigh: '#FFFFFF',
  surfaceVar: '#EAE3D5',
  ink: '#1A1F2E',
  ink2: '#3C4252',
  ink3: '#6B6F7B',
  hair: 'rgba(26,31,46,0.08)',
  outline: 'rgba(26,31,46,0.16)',
  gold: '#7A5E2A',
  goldSoft: '#F1E5C8',
  goldDeep: '#3F2F0A',
  sage: '#3F5340',
  sageSoft: '#D9E0D4',
  warn: '#7A4422',
  warnSoft: '#EFD9C4',
  danger: '#B53A3A',
  white: '#FFFFFF',
  black: '#000000',
} as const;

export const lightColors = {
  background: palette.bg,
  surface: palette.surface,
  surfaceHigh: palette.surfaceHigh,
  surfaceVariant: palette.surfaceVar,
  border: palette.hair,
  outline: palette.outline,
  text: palette.ink,
  textMuted: palette.ink2,
  textDim: palette.ink3,
  textInverse: palette.bg,
  primary: '#0B0E14',
  primaryPressed: '#000000',
  primarySoft: palette.goldSoft,
  primarySoftText: palette.goldDeep,
  accent: palette.gold,
  success: palette.sage,
  successSoft: palette.sageSoft,
  warning: palette.warn,
  warningSoft: palette.warnSoft,
  danger: palette.danger,
} as const;

export const darkColors = lightColors;

export type ColorScheme = typeof lightColors;
