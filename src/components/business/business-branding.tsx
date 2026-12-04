"use client";

import { Check, Palette } from "lucide-react";
import type { BusinessTheme } from "@/lib/business/business-types";

interface BusinessBrandingProps {
  businessName: string;
  phone: string;
  selectedTheme: string;
  themes: BusinessTheme[];
  onThemeChange: (theme: string) => void;
}

export default function BusinessBranding({
  businessName,
  phone,
  selectedTheme,
  themes,
  onThemeChange,
}: BusinessBrandingProps) {
  const activeTheme =
    themes.find((theme) => theme.name === selectedTheme) ?? themes[0];

  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="border-b border-gray-100 p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <Palette className="text-blue-600" size={20} />

          <div>
            <h2 className="font-semibold">
              Receipt and marketing branding
            </h2>
            <p className="text-sm text-gray-500">
              Choose how your business appears on generated outputs.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        <div>
          <label className="mb-3 block text-sm font-medium">
            Brand theme
          </label>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {themes.map((theme) => {
              const isSelected = selectedTheme === theme.name;

              return (
                <button
                  key={theme.name}
                  type="button"
                  onClick={() => onThemeChange(theme.name)}
                  aria-pressed={isSelected}
                  className={`rounded-xl border p-3 text-left transition ${
                    isSelected
                      ? "border-blue-600 ring-2 ring-blue-100"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="mb-3 flex h-8 overflow-hidden rounded-lg">
                    <div
                      className="flex-1"
                      style={{ backgroundColor: theme.primary }}
                    />
                    <div
                      className="w-8"
                      style={{ backgroundColor: theme.accent }}
                    />
                    <div
                      className="w-8"
                      style={{ backgroundColor: theme.background }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium">
                      {theme.name}
                    </span>

                    {isSelected && (
                      <Check
                        size={15}
                        className="shrink-0 text-blue-600"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="rounded-2xl border p-5"
          style={{
            backgroundColor: activeTheme.background,
            borderColor: `${activeTheme.primary}20`,
          }}
        >
          <p
            className="mb-3 text-xs font-semibold uppercase tracking-wider"
            style={{ color: activeTheme.primary }}
          >
            Branding preview
          </p>

          <div className="rounded-xl bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl font-bold text-white"
                style={{ backgroundColor: activeTheme.primary }}
              >
                {businessName.trim().charAt(0).toUpperCase() || "B"}
              </div>

              <div>
                <p className="font-semibold">
                  {businessName || "Your business"}
                </p>

                <p className="text-xs text-gray-500">
                  {phone || "Your WhatsApp number"}
                </p>
              </div>
            </div>

            <div
              className="mt-4 rounded-lg px-3 py-2 text-xs font-semibold"
              style={{
                backgroundColor: activeTheme.accent,
                color: activeTheme.primary,
              }}
            >
              VERIFIED PURCHASE PROOF
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}