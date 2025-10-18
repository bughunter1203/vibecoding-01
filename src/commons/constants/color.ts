/**
 * Color Token System
 * <øÈ ´ptXÐ ”œ\ ìì  p
 * äl¨Ü| ìh\ ´ ìì Ü¤\
 */

// Primary Blue Colors
export const blue = {
  blue05: '#F0F7FF',
  blue10: '#DBEEFF',
  blue20: '#BDDBFF',
  blue30: '#93BEFF',
  blue40: '#6DA5FA',
  blue50: '#497CFF',
  blue60: '#3A5CF3', // System color *
  blue70: '#274AE1',
  blue80: '#1530A6',
  blue90: '#0B2184',
} as const;

// Gray Scale Colors
export const gray = {
  white: '#FFFFFF',
  gray05: '#F2F2F2',
  gray10: '#E4E4E4',
  gray20: '#D4D3D3',
  gray30: '#C7C7C7',
  gray40: '#ABABAB',
  gray50: '#919191',
  gray60: '#777777',
  gray70: '#5F5F5F',
  gray80: '#333333',
  gray90: '#1C1C1C',
  black: '#000000',
} as const;

// Red Colors (Error/Warning)
export const red = {
  red05: '#FDD7DC',
  red10: '#F797A4',
  red20: '#F4677A',
  red30: '#F03851', // Usage
  red40: '#E4112E',
  red50: '#B40E24',
  red60: '#B40E24',
} as const;

// Green Colors (Success/Positive)
export const green = {
  green05: '#D3F3E0',
  green10: '#92E6B9',
  green20: '#15D66F',
  green30: '#12B75F', // Usage
  green40: '#109C51',
  green50: '#0E723C',
  green60: '#084424',
} as const;

// Yellow Colors (Caution/Highlight)
export const yellow = {
  yellow05: '#FFE499',
  yellow10: '#FFD666',
  yellow20: '#FFC933',
  yellow30: '#FFB300',
  yellow40: '#EBA500',
  yellow50: '#D69600',
  yellow60: '#B27D00',
} as const;

// Cool Gray Colors
export const coolGray = {
  coolGray01: '#F8F8FA',
  coolGray05: '#F4F4F7',
  coolGray10: '#EDEEF2',
  coolGray20: '#DDDFE5',
  coolGray30: '#FFE499', // <øÈ pt0Á \Ü(
  coolGray40: '#D2D4DD',
  coolGray50: '#BBBECD',
  coolGray60: '#B0B3C4',
} as const;

// Gradient Colors
export const gradient = {
  primaryGradient01: 'linear-gradient(135deg, #3A5CF3 0%, #497CFF 100%)',
  skeletonGradient: 'linear-gradient(90deg, #F2F2F2 0%, #E4E4E4 50%, #F2F2F2 100%)',
} as const;

// Semantic Color Tokens (Light Mode)
export const semanticLight = {
  // Primary
  primary: blue.blue60,
  primaryHover: blue.blue70,
  primaryActive: blue.blue80,
  primaryDisabled: blue.blue20,

  // Background
  bgPrimary: gray.white,
  bgSecondary: gray.gray05,
  bgTertiary: gray.gray10,

  // Text
  textPrimary: gray.gray90,
  textSecondary: gray.gray70,
  textTertiary: gray.gray60,
  textDisabled: gray.gray40,
  textInverse: gray.white,

  // Border
  borderPrimary: gray.gray20,
  borderSecondary: gray.gray10,
  borderFocus: blue.blue60,

  // Status
  success: green.green30,
  error: red.red30,
  warning: yellow.yellow30,
  info: blue.blue50,

  // Surface
  surfaceDefault: gray.white,
  surfaceElevated: gray.white,
  surfaceOverlay: 'rgba(0, 0, 0, 0.5)',
} as const;

// Semantic Color Tokens (Dark Mode)
export const semanticDark = {
  // Primary
  primary: blue.blue50,
  primaryHover: blue.blue40,
  primaryActive: blue.blue30,
  primaryDisabled: blue.blue80,

  // Background
  bgPrimary: gray.gray90,
  bgSecondary: gray.gray80,
  bgTertiary: gray.gray70,

  // Text
  textPrimary: gray.gray05,
  textSecondary: gray.gray20,
  textTertiary: gray.gray30,
  textDisabled: gray.gray60,
  textInverse: gray.gray90,

  // Border
  borderPrimary: gray.gray70,
  borderSecondary: gray.gray80,
  borderFocus: blue.blue50,

  // Status
  success: green.green20,
  error: red.red20,
  warning: yellow.yellow20,
  info: blue.blue40,

  // Surface
  surfaceDefault: gray.gray90,
  surfaceElevated: gray.gray80,
  surfaceOverlay: 'rgba(0, 0, 0, 0.7)',
} as const;

// Color Palette Export
export const colors = {
  blue,
  gray,
  red,
  green,
  yellow,
  coolGray,
  gradient,
  light: semanticLight,
  dark: semanticDark,
} as const;

// Type Exports
export type BlueColor = keyof typeof blue;
export type GrayColor = keyof typeof gray;
export type RedColor = keyof typeof red;
export type GreenColor = keyof typeof green;
export type YellowColor = keyof typeof yellow;
export type CoolGrayColor = keyof typeof coolGray;
export type GradientColor = keyof typeof gradient;
export type SemanticLightColor = keyof typeof semanticLight;
export type SemanticDarkColor = keyof typeof semanticDark;

// Default Export
export default colors;
