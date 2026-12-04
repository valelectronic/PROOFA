// src/config/receipt-themes.ts

/**
 * PROOFA RECEIPT THEME SYSTEM
 *
 * Category themes control the visual appearance of receipts.
 * Seller branding is configured independently.
 */

export type ReceiptCategory =
  | "fashion"
  | "wigs"
  | "skincare"
  | "shoes"
  | "electronics"
  | "general";

export interface ReceiptTheme {
  name: string;
  description: string;

  // Category colours
  primary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  mutedText: string;
  border: string;

  // Typography preferences
  headingFont: "sans" | "serif" | "mono";
  bodyFont: "sans" | "mono";

  // Receipt presentation
  borderRadius: "medium" | "large";
  thankYouText: string;
}

/**
 * Six predefined category themes.
 */
export const RECEIPT_THEMES: Record<
  ReceiptCategory,
  ReceiptTheme
> = {
  fashion: {
    name: "Fashion & Clothing",
    description: "Modern, chic and contemporary.",

    primary: "#111111",
    accent: "#CCFF00",
    background: "#F3F4F6",
    surface: "#FFFFFF",
    text: "#111111",
    mutedText: "#6B7280",
    border: "#E5E7EB",

    headingFont: "sans",
    bodyFont: "sans",

    borderRadius: "large",
    thankYouText: "Thank you for your order!",
  },

  wigs: {
    name: "Wigs & Hair",
    description: "Elegant, luxurious and premium.",

    primary: "#5B21B6",
    accent: "#D4AF37",
    background: "#FAF5FF",
    surface: "#FFFFFF",
    text: "#2E1065",
    mutedText: "#7C6F91",
    border: "#E9D5FF",

    headingFont: "serif",
    bodyFont: "sans",

    borderRadius: "large",
    thankYouText: "We appreciate your business.",
  },

  skincare: {
    name: "Skincare & Cosmetics",
    description: "Clean, fresh and minimal.",

    primary: "#065F46",
    accent: "#FBCFE8",
    background: "#ECFDF5",
    surface: "#FFFFFF",
    text: "#064E3B",
    mutedText: "#6B8279",
    border: "#D1FAE5",

    headingFont: "sans",
    bodyFont: "sans",

    borderRadius: "large",
    thankYouText: "Glow on! Thank you.",
  },

  shoes: {
    name: "Shoes & Bags",
    description: "Bold, athletic and trendy.",

    primary: "#1E3A8A",
    accent: "#DC2626",
    background: "#F8FAFC",
    surface: "#FFFFFF",
    text: "#172554",
    mutedText: "#64748B",
    border: "#E2E8F0",

    headingFont: "sans",
    bodyFont: "sans",

    borderRadius: "medium",
    thankYouText: "You've got great taste!",
  },

  electronics: {
    name: "Electronics & Gadgets",
    description: "Technical, precise and trustworthy.",

    primary: "#0F172A",
    accent: "#06B6D4",
    background: "#F1F5F9",
    surface: "#FFFFFF",
    text: "#0F172A",
    mutedText: "#64748B",
    border: "#CBD5E1",

    headingFont: "mono",
    bodyFont: "sans",

    borderRadius: "medium",
    thankYouText: "Transaction successful. Thank you!",
  },

  general: {
    name: "General Retail",
    description: "Professional, simple and trustworthy.",

    primary: "#2563EB",
    accent: "#10B981",
    background: "#F9FAFB",
    surface: "#FFFFFF",
    text: "#111827",
    mutedText: "#6B7280",
    border: "#E5E7EB",

    headingFont: "sans",
    bodyFont: "sans",

    borderRadius: "large",
    thankYouText: "Payment received. Thank you!",
  },
};

/**
 * Independent seller branding.
 *
 * These values must never be overwritten by category themes.
 */
export interface BusinessBranding {
  businessName: string;
  logoUrl: string | null;
  brandColor: string;
}

/**
 * Default branding for a new business.
 */
export const DEFAULT_BUSINESS_BRANDING: BusinessBranding = {
  businessName: "",
  logoUrl: null,
  brandColor: "#2563EB",
};

/**
 * Retrieve a receipt theme by category.
 */
export function getReceiptTheme(
  category: ReceiptCategory
): ReceiptTheme {
  return RECEIPT_THEMES[category];
}