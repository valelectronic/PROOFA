import type { ReceiptCategory } from "@/config/receipt-themes";

export const NAIJA_HEADER_MESSAGES: Record<ReceiptCategory, string[]> = {
  fashion: [
    "Looking sharp! Thanks for shopping with us.",
    "You just copped a vibe. Wear it well!",
    "Fine clothes, better confidence. Thank you!",
  ],
  wigs: [
    "Your crown is ready. Wear it with confidence!",
    "Beauty no dey finish. Thanks for choosing us!",
    "Premium hair, premium vibes. Thank you!",
  ],
  skincare: [
    "Glow no dey lie. Your skin will thank you.",
    "Fresh face, fresh vibes. Thanks for your order!",
    "Your glow journey just got better!",
  ],
  shoes: [
    "Step out in style. Thanks for shopping with us!",
    "Good shoes, better moves. Enjoy your purchase!",
    "Your next step just got better!",
  ],
  electronics: [
    "Original gadgets only. No fake, no wahala.",
    "Battery 100%, quality 100%. Thank you for buying!",
    "Your sure plug for quality gadgets. Thank you!",
  ],
  general: [
    "Customer is King! Thank you for your patronage.",
    "See you next time. No dulling!",
    "Thank you for choosing our brand!",
  ],
};

/**
 * Convert a Naira amount into words.
 */
export function numberToWords(value: number): string {
  const ones = [
    "Zero", "One", "Two", "Three", "Four", "Five", "Six",
    "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
    "Thirteen", "Fourteen", "Fifteen", "Sixteen",
    "Seventeen", "Eighteen", "Nineteen",
  ];

  const tens = [
    "", "", "Twenty", "Thirty", "Forty",
    "Fifty", "Sixty", "Seventy", "Eighty", "Ninety",
  ];

  function convert(number: number): string {
    if (number < 20) return ones[number];

    if (number < 100) {
      return (
        tens[Math.floor(number / 10)] +
        (number % 10 ? `-${ones[number % 10]}` : "")
      );
    }

    if (number < 1000) {
      return (
        `${ones[Math.floor(number / 100)]} Hundred` +
        (number % 100 ? ` and ${convert(number % 100)}` : "")
      );
    }

    const units = [
      { value: 1_000_000_000_000, label: "Trillion" },
      { value: 1_000_000_000, label: "Billion" },
      { value: 1_000_000, label: "Million" },
      { value: 1_000, label: "Thousand" },
    ];

    for (const unit of units) {
      if (number >= unit.value) {
        const quotient = Math.floor(number / unit.value);
        const remainder = number % unit.value;

        return (
          `${convert(quotient)} ${unit.label}` +
          (remainder ? ` ${convert(remainder)}` : "")
        );
      }
    }

    return String(number);
  }

  if (!Number.isFinite(value) || value < 0) {
    return "Invalid Amount";
  }

  const roundedKobo = Math.round(value * 100);
  const naira = Math.floor(roundedKobo / 100);
  const kobo = roundedKobo % 100;

  if (naira > 999_999_999_999_999) {
    return "Amount exceeds supported range";
  }

  let result = `${convert(naira)} Naira`;

  if (kobo > 0) {
    result += ` and ${convert(kobo)} Kobo`;
  }

  return `${result} Only`;
}