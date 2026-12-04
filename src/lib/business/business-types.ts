export type BusinessType = "Online store" | "Physical shop";

export type CurrencyCode = "NGN" | "USD" | "GBP";

export interface BusinessTheme {
  name: string;
  primary: string;
  accent: string;
  background: string;
}

export interface BusinessFormData {
  businessName: string;
  category: string;
  phone: string;
  email: string;
  address: string;
  website: string;
  businessType: BusinessType;
  logoName: string;
  signature: string | null;
  signatureSaved: boolean;
  receiptPrefix: string;
  currency: CurrencyCode;
  selectedTheme: string;
}

export const BUSINESS_CATEGORIES = [
  "Fashion & Clothing",
  "Wigs & Hair",
  "Skincare & Cosmetics",
  "Shoes & Bags",
  "Electronics & Gadgets",
  "General Retail",
] as const;

export const BUSINESS_THEMES: BusinessTheme[] = [
  {
    name: "Fashion & Clothing",
    primary: "#111111",
    accent: "#CCFF00",
    background: "#F3F4F6",
  },
  {
    name: "Wigs & Hair",
    primary: "#5B21B6",
    accent: "#D4AF37",
    background: "#FAF5FF",
  },
  {
    name: "Skincare & Cosmetics",
    primary: "#065F46",
    accent: "#FBCFE8",
    background: "#ECFDF5",
  },
  {
    name: "Shoes & Bags",
    primary: "#1E3A8A",
    accent: "#DC2626",
    background: "#F8FAFC",
  },
  {
    name: "Electronics & Gadgets",
    primary: "#0F172A",
    accent: "#06B6D4",
    background: "#F1F5F9",
  },
  {
    name: "General Retail",
    primary: "#2563EB",
    accent: "#10B981",
    background: "#F9FAFB",
  },
];