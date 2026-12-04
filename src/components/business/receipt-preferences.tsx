"use client";

import { Settings } from "lucide-react";
import type { CurrencyCode } from "@/lib/business/business-types";

interface ReceiptPreferencesProps {
  receiptPrefix: string;
  currency: CurrencyCode;
  onReceiptPrefixChange: (value: string) => void;
  onCurrencyChange: (value: CurrencyCode) => void;
}

const inputClass =
  "w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function ReceiptPreferences({
  receiptPrefix,
  currency,
  onReceiptPrefixChange,
  onCurrencyChange,
}: ReceiptPreferencesProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="border-b border-gray-100 p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <Settings className="text-blue-600" size={20} />

          <div>
            <h2 className="font-semibold">Receipt preferences</h2>
            <p className="text-sm text-gray-500">
              Set your default receipt numbering and currency.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
        <div>
          <label
            htmlFor="receipt-prefix"
            className="mb-2 block text-sm font-medium"
          >
            Receipt number prefix
          </label>

          <input
            id="receipt-prefix"
            value={receiptPrefix}
            onChange={(event) =>
              onReceiptPrefixChange(event.target.value.toUpperCase())
            }
            maxLength={8}
            placeholder="PRF"
            className={inputClass}
          />

          <p className="mt-2 text-xs text-gray-500">
            Example: {receiptPrefix || "PRF"}-20261203-0001
          </p>
        </div>

        <div>
          <label
            htmlFor="default-currency"
            className="mb-2 block text-sm font-medium"
          >
            Default currency
          </label>

          <select
            id="default-currency"
            value={currency}
            onChange={(event) =>
              onCurrencyChange(event.target.value as CurrencyCode)
            }
            className={`${inputClass} bg-white`}
          >
            <option value="NGN">Nigerian Naira (₦)</option>
            <option value="USD">US Dollar ($)</option>
            <option value="GBP">British Pound (£)</option>
          </select>
        </div>
      </div>
    </section>
  );
}