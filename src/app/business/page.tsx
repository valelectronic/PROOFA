"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Save, Store } from "lucide-react";

import BusinessProfile from "@/components/business/business-profile";
import BusinessBranding from "@/components/business/business-branding";
import SignaturePad from "@/components/business/signature-pad";
import ReceiptPreferences from "@/components/business/receipt-preferences";
import AccountSettings from "@/components/business/account-settings";

import {
  BUSINESS_CATEGORIES,
  BUSINESS_THEMES,
  type BusinessType,
  type CurrencyCode,
} from "@/lib/business/business-types";

export default function BusinessPage() {
  const [businessName, setBusinessName] = useState("Uche Boutique");
  const [category, setCategory] = useState("Fashion & Clothing");
  const [phone, setPhone] = useState("+234 801 234 5678");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("Lagos, Nigeria");
  const [website, setWebsite] = useState("");
  const [businessType, setBusinessType] =
    useState<BusinessType>("Online store");

  const [logoName, setLogoName] = useState("");
  const [signature, setSignature] = useState<string | null>(null);
  const [signatureSaved, setSignatureSaved] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);

  const [receiptPrefix, setReceiptPrefix] = useState("PRF");
  const [currency, setCurrency] = useState<CurrencyCode>("NGN");
  const [selectedTheme, setSelectedTheme] =
    useState("Fashion & Clothing");

  const [saved, setSaved] = useState(false);

  function markChanged() {
    setSaved(false);
  }

  function handleLogoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    setLogoName(file.name);
    markChanged();
  }

  function handleCategoryChange(value: string) {
    setCategory(value);
    setSelectedTheme(value);
    markChanged();
  }

  function handleThemeChange(value: string) {
    setSelectedTheme(value);
    setCategory(value);
    markChanged();
  }

  function handleSignatureSave(value: string) {
    setSignature(value);
    setSignatureSaved(true);
    markChanged();
  }

  function handleSignatureClear() {
    setSignature(null);
    setSignatureSaved(false);
    setHasDrawn(false);
    markChanged();
  }

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (hasDrawn && !signatureSaved) {
      alert("Please save your signature before saving your business settings.");
      return;
    }

    setSaved(true);
  }

  return (
    <main className="min-h-screen bg-gray-50 pb-28 text-gray-900">
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-8">
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-gray-900"
          >
            <ArrowLeft size={16} />
            Back to dashboard
          </Link>

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
              <Store size={23} />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Business settings
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Manage your business profile and Proofa branding.
              </p>
            </div>
          </div>
        </header>

        <form onSubmit={handleSave} className="space-y-6">
          <BusinessProfile
            businessName={businessName}
            category={category}
            phone={phone}
            email={email}
            address={address}
            website={website}
            businessType={businessType}
            logoName={logoName}
            categories={BUSINESS_CATEGORIES}
            onBusinessNameChange={(value) => {
              setBusinessName(value);
              markChanged();
            }}
            onCategoryChange={handleCategoryChange}
            onPhoneChange={(value) => {
              setPhone(value);
              markChanged();
            }}
            onEmailChange={(value) => {
              setEmail(value);
              markChanged();
            }}
            onAddressChange={(value) => {
              setAddress(value);
              markChanged();
            }}
            onWebsiteChange={(value) => {
              setWebsite(value);
              markChanged();
            }}
            onBusinessTypeChange={(value) => {
              setBusinessType(value);
              markChanged();
            }}
            onLogoChange={handleLogoChange}
          />

          <BusinessBranding
            businessName={businessName}
            phone={phone}
            selectedTheme={selectedTheme}
            themes={BUSINESS_THEMES}
            onThemeChange={handleThemeChange}
          />

          <SignaturePad
            signature={signature}
            signatureSaved={signatureSaved}
            onSave={handleSignatureSave}
            onClear={handleSignatureClear}
            onChange={markChanged}
            onDrawnChange={setHasDrawn}
          />

          <ReceiptPreferences
            receiptPrefix={receiptPrefix}
            currency={currency}
            onReceiptPrefixChange={(value) => {
              setReceiptPrefix(value);
              markChanged();
            }}
            onCurrencyChange={(value) => {
              setCurrency(value);
              markChanged();
            }}
          />

          <AccountSettings />

          <div className="sticky bottom-20 z-10 rounded-2xl border border-gray-200 bg-white/95 p-4 shadow-lg backdrop-blur sm:bottom-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-gray-500">
                {saved
                  ? "Changes confirmed in this page. Database saving is not connected yet."
                  : "Review your business details before saving."}
              </p>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                {saved ? <Check size={17} /> : <Save size={17} />}
                {saved ? "Changes noted" : "Save changes"}
              </button>
            </div>
          </div>
        </form>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-gray-200 bg-white px-3 py-3">
        <div className="mx-auto flex max-w-xl items-center justify-around">
          <Link
            href="/"
            className="flex flex-col items-center gap-1 text-xs text-gray-500"
          >
            <Store size={19} />
            Home
          </Link>

          <Link
            href="/receipts"
            className="flex flex-col items-center gap-1 text-xs text-gray-500"
          >
            <Store size={19} />
            Transactions
          </Link>

          <Link
            href="/create"
            className="flex flex-col items-center gap-1 text-xs text-gray-500"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
              +
            </span>
            Create
          </Link>

          <Link
            href="/marketing"
            className="flex flex-col items-center gap-1 text-xs text-gray-500"
          >
            <Store size={19} />
            Marketing
          </Link>

          <Link
            href="/business"
            className="flex flex-col items-center gap-1 text-xs font-semibold text-blue-600"
          >
            <Store size={19} />
            Business
          </Link>
        </div>
      </nav>
    </main>
  );
}