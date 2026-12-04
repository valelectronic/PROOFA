"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft, Plus, Trash2, ShoppingBag, UserRound,
  CreditCard, MessageSquare, Upload, FileImage, X,
  Sparkles, ClipboardPaste, CheckCircle2, Info,
} from "lucide-react";

type Item = {
  id: number;
  name: string;
  quantity: number;
  price: string;
};

export default function CreatePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [customerName, setCustomerName] = useState("");
  const [amountPaid, setAmountPaid] = useState("0");
  const [headerMessage, setHeaderMessage] = useState(
    "Thank you for buying from our business!",
  );
  const [customerReview, setCustomerReview] = useState("");
  const [whatsappText, setWhatsappText] = useState("");
  const [evidenceFiles, setEvidenceFiles] = useState<File[]>([]);
  const [isExtracting, setIsExtracting] = useState(false);
  const [items, setItems] = useState<Item[]>([
    { id: 1, name: "", quantity: 1, price: "" },
  ]);

  const total = items.reduce(
    (sum, item) => sum + item.quantity * (Number(item.price) || 0),
    0,
  );
  const paid = Number(amountPaid) || 0;
  const balance = Math.max(total - paid, 0);

  function formatCurrency(value: number) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 2,
    }).format(value);
  }

  function addItem() {
    setItems((current) => [
      ...current,
      { id: Date.now(), name: "", quantity: 1, price: "" },
    ]);
  }

  function removeItem(id: number) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  function updateItem(
    id: number,
    field: keyof Item,
    value: string | number,
  ) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    );
  }

  function handleFileSelection(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const selectedFiles = Array.from(event.target.files || []);
    setEvidenceFiles((current) => [...current, ...selectedFiles]);
    event.target.value = "";
  }

  function removeEvidenceFile(index: number) {
    setEvidenceFiles((current) =>
      current.filter((_, fileIndex) => fileIndex !== index),
    );
  }

  async function handleExtraction() {
    if (!evidenceFiles.length && !whatsappText.trim()) {
      alert("Upload evidence or paste a WhatsApp conversation first.");
      return;
    }

    setIsExtracting(true);

    // AI extraction is not connected yet.
    // Do not present uploaded evidence as verified payment.

    alert(
      "The Magic Box interface is ready. AI extraction will be connected when the backend and AI service are integrated.",
    );

    setIsExtracting(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validItems = items.filter(
      (item) =>
        item.name.trim() &&
        item.quantity > 0 &&
        Number(item.price) >= 0 &&
        item.price !== "",
    );

    if (!validItems.length) {
      alert("Please add at least one valid item.");
      return;
    }

    if (paid > total) {
      alert("Amount paid cannot exceed the transaction total.");
      return;
    }

    // Database saving and both output generations are not connected yet.
    alert(
      "Transaction details completed. Database saving, PDF generation and Marketing Post generation will be connected in the next development stage.",
    );
  }

  const inputClass =
    "mt-2 h-12 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-sm outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10";

  const textareaClass =
    "mt-2 w-full rounded-xl border border-[#E5E7EB] bg-white p-3 text-sm outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10";

  const sectionClass =
    "rounded-[22px] border border-[#E5E7EB] bg-white p-4";

  return (
    <main className="min-h-screen bg-[#F9FAFB] text-[#111827]">
      <div className="mx-auto min-h-screen w-full max-w-md pb-12">
        <header className="flex items-center gap-3 px-5 pb-5 pt-7">
          <Link
            href="/"
            aria-label="Back to dashboard"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white transition hover:bg-[#F3F4F6]"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold">Create transaction</h1>
            <p className="mt-0.5 text-xs text-[#6B7280]">
              Record a new customer purchase
            </p>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="space-y-5 px-5">
          {/* MAGIC BOX */}
          <section className="overflow-hidden rounded-[22px] border border-[#BFDBFE] bg-white shadow-sm">
            <div className="bg-[#EFF6FF] p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] shadow-sm">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold">Magic Box</h2>
                  <p className="text-xs text-[#6B7280]">
                    Let AI fill in your transaction details.
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-5 text-[#475569]">
                Upload a payment screenshot, WhatsApp chat or paste
                a conversation. Proofa will extract the available
                purchase information for you to review.
              </p>
            </div>

            <div className="space-y-4 p-4">
              {/* Clear optional status */}
              <div className="flex items-start gap-2 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 py-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                <p className="text-xs leading-5 text-[#475569]">
                  <strong className="text-[#111827]">Optional.</strong>{" "}
                  You can skip this section and enter your transaction
                  details manually below. No upload or conversation is
                  required.
                </p>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                multiple
                onChange={handleFileSelection}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#BFDBFE] bg-[#F8FAFF] px-4 py-6 text-center transition hover:border-[#2563EB] hover:bg-[#EFF6FF]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#2563EB] shadow-sm">
                  <Upload className="h-5 w-5" />
                </div>
                <span className="mt-3 text-sm font-semibold">
                  Upload purchase evidence
                </span>
                <span className="mt-1 text-xs text-[#6B7280]">
                  Payment screenshots, WhatsApp screenshots or PDFs
                </span>
                <span className="mt-3 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white">
                  Choose files
                </span>
              </button>

              {evidenceFiles.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#374151]">
                    Selected evidence ({evidenceFiles.length})
                  </p>
                  {evidenceFiles.map((file, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] p-3"
                    >
                      <FileImage className="h-5 w-5 shrink-0 text-[#2563EB]" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium">
                          {file.name}
                        </p>
                        <p className="text-[10px] text-[#9CA3AF]">
                          {(file.size / 1024).toFixed(0)} KB
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeEvidenceFile(index)}
                        aria-label={`Remove ${file.name}`}
                        className="rounded-lg p-1 text-[#DC2626] hover:bg-red-50"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-[#E5E7EB]" />
                <span className="text-[10px] font-medium tracking-wide text-[#9CA3AF]">
                  OR PASTE A CONVERSATION
                </span>
                <div className="h-px flex-1 bg-[#E5E7EB]" />
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs font-semibold text-[#374151]">
                  <ClipboardPaste className="h-4 w-4 text-[#2563EB]" />
                  WhatsApp conversation
                </label>
                <textarea
                  value={whatsappText}
                  onChange={(event) => setWhatsappText(event.target.value)}
                  placeholder="Paste the customer's WhatsApp conversation here..."
                  rows={5}
                  className={textareaClass}
                />
              </div>

              <button
                type="button"
                onClick={handleExtraction}
                disabled={isExtracting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] py-3.5 text-sm font-bold text-white transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Sparkles className="h-4 w-4" />
                {isExtracting ? "Processing evidence..." : "Extract Details"}
              </button>

              <p className="text-center text-[11px] leading-5 text-[#9CA3AF]">
                Extracted details will need your review before
                they are used in a transaction.
              </p>
            </div>
          </section>

          {/* CUSTOMER */}
          <section className={sectionClass}>
            <div className="flex items-center gap-2">
              <UserRound className="h-5 w-5 text-[#2563EB]" />
              <h2 className="text-sm font-bold">Customer information</h2>
            </div>
            <label className="mt-4 block text-xs font-medium text-[#6B7280]">
              Customer name (optional)
            </label>
            <input
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              placeholder="Enter customer name"
              className={inputClass}
            />
          </section>

          {/* ITEMS */}
          <section className={sectionClass}>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold">Items purchased</h2>
                <p className="mt-1 text-xs text-[#6B7280]">
                  Add products, quantities and prices.
                </p>
              </div>
              <ShoppingBag className="h-5 w-5 text-[#2563EB]" />
            </div>

            <div className="mt-4 space-y-4">
              {items.map((item, index) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E5E7EB] p-3"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-xs font-semibold">Item {index + 1}</p>
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove item ${index + 1}`}
                        className="rounded-lg p-1 text-[#DC2626] hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <input
                    value={item.name}
                    onChange={(event) =>
                      updateItem(item.id, "name", event.target.value)
                    }
                    placeholder="Product name"
                    className="h-11 w-full rounded-lg border border-[#E5E7EB] px-3 text-sm outline-none focus:border-[#2563EB]"
                    required
                  />

                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] text-[#6B7280]">
                        Quantity
                      </label>
                      <input
                        type="number"
                        min="1"
                        step="1"
                        value={item.quantity}
                        onChange={(event) =>
                          updateItem(
                            item.id,
                            "quantity",
                            Math.max(1, Number(event.target.value)),
                          )
                        }
                        className="mt-1 h-11 w-full rounded-lg border border-[#E5E7EB] px-3 text-sm outline-none focus:border-[#2563EB]"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-[#6B7280]">
                        Unit price (₦)
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={item.price}
                        onChange={(event) =>
                          updateItem(item.id, "price", event.target.value)
                        }
                        placeholder="0"
                        className="mt-1 h-11 w-full rounded-lg border border-[#E5E7EB] px-3 text-sm outline-none focus:border-[#2563EB]"
                        required
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addItem}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#BFDBFE] py-3 text-sm font-semibold text-[#2563EB] transition hover:bg-[#EFF6FF]"
            >
              <Plus className="h-4 w-4" />
              Add another item
            </button>
          </section>

          {/* PAYMENT */}
          <section className={sectionClass}>
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-[#2563EB]" />
              <h2 className="text-sm font-bold">Payment information</h2>
            </div>

            <div className="mt-4 rounded-xl bg-[#F9FAFB] p-4">
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Total</span>
                <span className="font-bold">{formatCurrency(total)}</span>
              </div>
              <div className="mt-3 flex justify-between text-sm">
                <span className="text-[#6B7280]">Amount paid</span>
                <span className="font-semibold">{formatCurrency(paid)}</span>
              </div>
              <div className="mt-3 flex justify-between text-sm">
                <span className="text-[#6B7280]">Balance</span>
                <span className="font-semibold text-[#D97706]">
                  {formatCurrency(balance)}
                </span>
              </div>
            </div>

            <label className="mt-4 block text-xs font-medium text-[#6B7280]">
              Amount paid (₦)
            </label>
            <input
              type="number"
              min="0"
              max={total}
              step="0.01"
              value={amountPaid}
              onChange={(event) => setAmountPaid(event.target.value)}
              placeholder="Enter amount received"
              className={inputClass}
            />
            <p className="mt-2 text-[11px] leading-5 text-[#9CA3AF]">
              Enter zero if the customer has not paid yet. Confirm
              payment independently of uploaded evidence.
            </p>
          </section>

          {/* MARKETING CONTENT */}
          <section className={sectionClass}>
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-[#2563EB]" />
              <h2 className="text-sm font-bold">Marketing content</h2>
            </div>

            <label className="mt-4 block text-xs font-medium text-[#6B7280]">
              Marketing header
            </label>
            <textarea
              value={headerMessage}
              onChange={(event) => setHeaderMessage(event.target.value)}
              rows={2}
              maxLength={160}
              className={textareaClass}
            />

            <div className="mt-4">
              <label className="block text-xs font-medium text-[#6B7280]">
                Customer review (optional)
              </label>
              <textarea
                value={customerReview}
                onChange={(event) => setCustomerReview(event.target.value)}
                placeholder="Add a customer review if available..."
                rows={3}
                maxLength={300}
                className={textareaClass}
              />
            </div>
          </section>

          {/* OUTPUT INFORMATION */}
          <section className="rounded-[22px] border border-[#BBF7D0] bg-[#F0FDF4] p-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
              <h2 className="text-sm font-bold text-[#166534]">
                Two outputs. One transaction.
              </h2>
            </div>
            <div className="mt-3 space-y-2 text-xs leading-5 text-[#166534]">
              <p>
                <strong>Full Receipt:</strong> A financial PDF saved
                to your dashboard.
              </p>
              <p>
                <strong>Marketing Post:</strong> Purchase evidence
                ready to share with customers.
              </p>
            </div>
            <p className="mt-3 text-[11px] leading-5 text-[#15803D]">
              Your private financial information will never appear
              in the Marketing Post.
            </p>
          </section>

          {/* SUBMIT */}
          <button
            type="submit"
            className="flex w-full items-center justify-center rounded-2xl bg-[#2563EB] px-5 py-4 text-sm font-bold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)] transition hover:bg-[#1D4ED8] active:scale-[0.99]"
          >
            Create Transaction
          </button>

          <p className="pb-5 text-center text-xs leading-5 text-[#9CA3AF]">
            Review your transaction details before creating.
          </p>
        </form>
      </div>
    </main>
  );
}