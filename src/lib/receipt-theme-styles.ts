// src/lib/receipt-theme-styles.ts

import {
  getReceiptTheme,
  type ReceiptCategory,
} from "@/config/receipt-themes";

/**
 * Shared receipt styling.
 *
 * This structure uses serialisable CSS values so it can be
 * consumed by both the browser preview and ImageResponse.
 */
export interface ReceiptThemeStyles {
  primaryColor: string;
  accentColor: string;

  backgroundColor: string;
  surfaceColor: string;

  textColor: string;
  mutedTextColor: string;
  borderColor: string;

  headingFontFamily: string;
  bodyFontFamily: string;

  borderRadius: string;
  thankYouText: string;
}

/**
 * Resolve a category theme into reusable styling values.
 */
export function getReceiptThemeStyles(
  category: ReceiptCategory
): ReceiptThemeStyles {
  const theme = getReceiptTheme(category);

  return {
    primaryColor: theme.primary,
    accentColor: theme.accent,

    backgroundColor: theme.background,
    surfaceColor: theme.surface,

    textColor: theme.text,
    mutedTextColor: theme.mutedText,
    borderColor: theme.border,

    headingFontFamily: getFontFamily(theme.headingFont),
    bodyFontFamily: getFontFamily(theme.bodyFont),

    borderRadius:
      theme.borderRadius === "large" ? "20px" : "10px",

    thankYouText: theme.thankYouText,
  };
}

/**
 * Convert the theme's typography preference into a CSS font stack.
 */
function getFontFamily(
  font: "sans" | "serif" | "mono"
): string {
  const fontFamilies = {
    sans: "Arial, Helvetica, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    mono: "monospace",
  };

  return fontFamilies[font];
}