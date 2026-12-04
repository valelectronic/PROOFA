"use client";

import type { ChangeEvent } from "react";
import { Building2, Image as ImageIcon, MapPin, Store, Upload } from "lucide-react";
import type { BusinessType } from "@/lib/business/business-types";

interface BusinessProfileProps {
  businessName: string;
  category: string;
  phone: string;
  email: string;
  address: string;
  website: string;
  businessType: BusinessType;
  logoName: string;
  categories: readonly string[];
  onBusinessNameChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onAddressChange: (value: string) => void;
  onWebsiteChange: (value: string) => void;
  onBusinessTypeChange: (value: BusinessType) => void;
  onLogoChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

const inputClass =
  "w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const labelClass = "mb-2 block text-sm font-medium";

export default function BusinessProfile({
  businessName,
  category,
  phone,
  email,
  address,
  website,
  businessType,
  logoName,
  categories,
  onBusinessNameChange,
  onCategoryChange,
  onPhoneChange,
  onEmailChange,
  onAddressChange,
  onWebsiteChange,
  onBusinessTypeChange,
  onLogoChange,
}: BusinessProfileProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="border-b border-gray-100 p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <Building2 className="text-blue-600" size={20} />

          <div>
            <h2 className="font-semibold">Business profile</h2>
            <p className="text-sm text-gray-500">
              The details customers will see on your receipts.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        <div>
          <label className={labelClass}>Business logo</label>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 text-gray-400">
              <ImageIcon size={28} />
            </div>

            <div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold transition hover:bg-gray-50">
                <Upload size={16} />
                Upload logo

                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={onLogoChange}
                />
              </label>

              <p className="mt-2 text-xs text-gray-500">
                {logoName || "PNG, JPG or WEBP. Square images work best."}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Business name *</label>
            <input
              required
              value={businessName}
              onChange={(event) => onBusinessNameChange(event.target.value)}
              placeholder="e.g. Uche Boutique"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Business category *</label>
            <select
              value={category}
              onChange={(event) => onCategoryChange(event.target.value)}
              className={`${inputClass} bg-white`}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Phone / WhatsApp number *</label>
            <input
              required
              value={phone}
              onChange={(event) => onPhoneChange(event.target.value)}
              placeholder="+234..."
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              Business email{" "}
              <span className="font-normal text-gray-400">(Optional)</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(event) => onEmailChange(event.target.value)}
              placeholder="hello@yourbusiness.com"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Business location</label>
            <div className="relative">
              <MapPin
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={address}
                onChange={(event) => onAddressChange(event.target.value)}
                placeholder="City, state or shop address"
                className={`${inputClass} pl-10`}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>
              Website or social link{" "}
              <span className="font-normal text-gray-400">(Optional)</span>
            </label>
            <input
              type="url"
              value={website}
              onChange={(event) => onWebsiteChange(event.target.value)}
              placeholder="https://instagram.com/yourbusiness"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Business type</label>

          <div className="grid grid-cols-2 gap-3">
            {(["Online store", "Physical shop"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => onBusinessTypeChange(type)}
                className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                  businessType === type
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}