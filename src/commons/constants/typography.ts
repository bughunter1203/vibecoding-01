/**
 * Typography Token System
 * <øÈ ´ptXÐ ”œ\ Àtìø˜<  p
 * Korean/English „¬ ÀÐ, Mobile/Desktop Q ÀÐ
 */

// Font Family Tokens
export const fontFamily = {
  korean: 'Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  english: 'SUIT Variable, -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  system: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
} as const;

// Font Weight Tokens
export const fontWeight = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
} as const;

// Typography Style Interface
export interface TypographyStyle {
  fontFamily: string;
  fontWeight: number;
  fontSize: number;
  lineHeight: number;
  letterSpacing?: number;
}

// Web Headline Tokens (ù äÜ|x)
export const webHeadline = {
  headline01: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.semibold,
    fontSize: 48,
    lineHeight: 60,
    letterSpacing: 0,
  },
  headline02: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.semibold,
    fontSize: 36,
    lineHeight: 48,
    letterSpacing: 0,
  },
  headline03: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.semibold,
    fontSize: 28,
    lineHeight: 36,
    letterSpacing: 0,
  },
} as const;

// Headline Tokens (äÜ|x)
export const headline = {
  headline01: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.bold,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: 0,
  },
  headline02: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.extrabold,
    fontSize: 22,
    lineHeight: 30,
    letterSpacing: 0,
  },
  headline03: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.bold,
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: 0,
  },
} as const;

// Title Tokens (ÀtÀ)
export const title = {
  title01: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.bold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 0,
  },
  title02: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.bold,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0,
  },
  title03: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.bold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  subTitle01: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.semibold,
    fontSize: 14,
    lineHeight: 22,
    letterSpacing: 0,
  },
  subTitle02: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.semibold,
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: 0,
  },
} as const;

// Body Tokens (ø8)
export const body = {
  // Medium Weight Body
  body01_m: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.medium,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
  },
  body02_m: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.medium,
    fontSize: 14,
    lineHeight: 22,
    letterSpacing: 0,
  },
  body03: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.medium,
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: 0,
  },
  // Regular Weight Body
  body01: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.regular,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0,
  },
  body02_s: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.regular,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  body03_regular: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.regular,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
  },
} as const;

// Caption Tokens (¡X)
export const caption = {
  caption01: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.semibold,
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: 0,
  },
  caption02_m: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.semibold,
    fontSize: 10,
    lineHeight: 12,
    letterSpacing: 0,
  },
  caption02_s: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.medium,
    fontSize: 10,
    lineHeight: 12,
    letterSpacing: 0,
  },
  caption03: {
    fontFamily: fontFamily.korean,
    fontWeight: fontWeight.semibold,
    fontSize: 8,
    lineHeight: 12,
    letterSpacing: 0,
  },
} as const;

// Mobile Typography (¨|© - D”Ü p¤l±ü äx  ¬©)
export const mobile = {
  webHeadline: {
    headline01: {
      fontFamily: fontFamily.korean,
      fontWeight: fontWeight.semibold,
      fontSize: 32, // ¨|Ð” ‘Œ
      lineHeight: 40,
      letterSpacing: 0,
    },
    headline02: {
      fontFamily: fontFamily.korean,
      fontWeight: fontWeight.semibold,
      fontSize: 28,
      lineHeight: 36,
      letterSpacing: 0,
    },
    headline03: {
      fontFamily: fontFamily.korean,
      fontWeight: fontWeight.semibold,
      fontSize: 24,
      lineHeight: 32,
      letterSpacing: 0,
    },
  },
  headline: {
    headline01: {
      fontFamily: fontFamily.korean,
      fontWeight: fontWeight.bold,
      fontSize: 20,
      lineHeight: 28,
      letterSpacing: 0,
    },
    headline02: {
      fontFamily: fontFamily.korean,
      fontWeight: fontWeight.extrabold,
      fontSize: 18,
      lineHeight: 24,
      letterSpacing: 0,
    },
    headline03: {
      fontFamily: fontFamily.korean,
      fontWeight: fontWeight.bold,
      fontSize: 16,
      lineHeight: 22,
      letterSpacing: 0,
    },
  },
  // ¨|Ð” title, body, caption@ p¤l±ü Ù|XŒ ¬©
  title,
  body,
  caption,
} as const;

// Desktop Typography (p¤l±© - 0ø)
export const desktop = {
  webHeadline,
  headline,
  title,
  body,
  caption,
} as const;

// Unified Typography Export
export const typography = {
  fontFamily,
  fontWeight,
  mobile,
  desktop,
  // Á ü© (backward compatibility)
  webHeadline,
  headline,
  title,
  body,
  caption,
} as const;

// Helper Function: CSS 8ô Ý1
export const getTypographyCSS = (style: TypographyStyle): string => {
  return `
    font-family: ${style.fontFamily};
    font-weight: ${style.fontWeight};
    font-size: ${style.fontSize}px;
    line-height: ${style.lineHeight}px;
    ${style.letterSpacing !== undefined ? `letter-spacing: ${style.letterSpacing}px;` : ''}
  `.trim();
};

// Helper Function: Responsive Typography CSS Ý1
export const getResponsiveTypographyCSS = (
  mobileStyle: TypographyStyle,
  desktopStyle: TypographyStyle,
  breakpoint: number = 768
): string => {
  return `
    /* Mobile */
    font-family: ${mobileStyle.fontFamily};
    font-weight: ${mobileStyle.fontWeight};
    font-size: ${mobileStyle.fontSize}px;
    line-height: ${mobileStyle.lineHeight}px;
    ${mobileStyle.letterSpacing !== undefined ? `letter-spacing: ${mobileStyle.letterSpacing}px;` : ''}

    /* Desktop */
    @media (min-width: ${breakpoint}px) {
      font-family: ${desktopStyle.fontFamily};
      font-weight: ${desktopStyle.fontWeight};
      font-size: ${desktopStyle.fontSize}px;
      line-height: ${desktopStyle.lineHeight}px;
      ${desktopStyle.letterSpacing !== undefined ? `letter-spacing: ${desktopStyle.letterSpacing}px;` : ''}
    }
  `.trim();
};

// Type Exports
export type FontFamily = keyof typeof fontFamily;
export type FontWeight = keyof typeof fontWeight;
export type WebHeadlineStyle = keyof typeof webHeadline;
export type HeadlineStyle = keyof typeof headline;
export type TitleStyle = keyof typeof title;
export type BodyStyle = keyof typeof body;
export type CaptionStyle = keyof typeof caption;

// Default Export
export default typography;
