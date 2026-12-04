"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Download,
  Share2,
  FileText,
  Image as ImageIcon,
} from "lucide-react";

import {
  ReceiptPreview,
  type ReceiptBranding,
  type ReceiptItem,
} from "@/components/receipt-preview";

type PreviewMode = "receipt" | "socialProof";

const branding: ReceiptBranding = {
  businessName: "Uche Boutique",
  logoUrl: "",
  phoneNumber: "+234 801 234 5678",
  address: "Lagos, Nigeria",
  brandColor: "#111111",
};

const items: ReceiptItem[] = [
  {
    id: "item-1",
    name: "Ankara gown",
    quantity: 2,
    unitPrice: 25000,
  },
  {
    id: "item-2",
    name: "Handbag",
    quantity: 1,
    unitPrice: 18000,
  },
  {
    id: "item-3",
    name: "Sandals",
    quantity: 1,
    unitPrice: 12000,
  },
];

const total = items.reduce(
  (sum, item) => sum + item.quantity * item.unitPrice,
  0
);

const amountPaid = 80000;
const balance = Math.max(total - amountPaid, 0);

function PreviewContent() {
  const searchParams = useSearchParams();

  const requestedMode = searchParams.get("mode");
  const transactionId =
    searchParams.get("transaction") || "PRF-20261203-0001";

  const [mode, setMode] = useState<PreviewMode>(
    requestedMode === "receipt" ? "receipt" : "socialProof"
  );

  const handleShare = async () => {
    const shareData = {
      title: mode === "receipt" ? "Sales Receipt" : "Purchase Proof",
      text: `Purchase from ${branding.businessName}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        alert("Preview link copied.");
        return;
      }

      alert("Sharing is not supported by this browser.");
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        alert("Unable to share this preview.");
      }
    }
  };

  return (
    <main className="min-h-screen bg-[#F9FAFB] pb-28 text-[#111827]">
      <header className="sticky top-0 z-20 border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-gray-600"
          >
            <ArrowLeft size={18} />
            Back
          </Link>

          <h1 className="text-base font-bold">Preview Output</h1>

          <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
            Preview
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">
            Your generated output
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            View either output generated from this transaction.
          </p>

          <p className="mt-2 text-xs text-gray-400">
            Reference: {transactionId}
          </p>
        </div>

        <div className="mx-auto mb-6 grid max-w-md grid-cols-2 gap-2 rounded-xl border border-gray-200 bg-white p-2">
          <button
            type="button"
            onClick={() => setMode("socialProof")}
            className={`flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold transition ${
              mode === "socialProof"
                ? "bg-[#111111] text-white"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <ImageIcon size={17} />
            Marketing Post
          </button>

          <button
            type="button"
            onClick={() => setMode("receipt")}
            className={`flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold transition ${
              mode === "receipt"
                ? "bg-[#111111] text-white"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <FileText size={17} />
            Full Receipt
          </button>
        </div>

        <div className="mx-auto max-w-md rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
          <ReceiptPreview
            category="fashion"
            branding={branding}
            mode={mode}
            receiptNumber={transactionId}
            date="4 December 2026"
            customerName="Customer"
            items={items}
            amountPaid={amountPaid}
            balance={balance}
            headerMessage="I bought from Uche Boutique, she no dey disappoint!"
            customerReview="Excellent quality. I will definitely buy again!"
            privacy={{
              showItemPrices: mode === "receipt",
              showTotal: mode === "receipt",
              showBalance: mode === "receipt",
            }}
            verificationUrl={`/verify/${transactionId}`}
          />
        </div>

        <div className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleShare}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#111111] px-4 py-4 text-sm font-semibold text-white"
          >
            <Share2 size={18} />
            Share
          </button>

          <button
            type="button"
            disabled
            className="flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-4 text-sm font-semibold text-gray-400"
          >
            <Download size={18} />
            Download
          </button>
        </div>

        <p className="mx-auto mt-3 max-w-md text-center text-xs text-gray-400">
          Download and image-sharing functionality will be connected
          when the output generation API is implemented.
        </p>
      </section>
    </main>
  );
}

export default function PreviewPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm text-gray-500">
          Loading preview...
        </div>
      }
    >
      <PreviewContent />
    </Suspense>
  );
}