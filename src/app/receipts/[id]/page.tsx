import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Download,
  FileText,
  Image as ImageIcon,
  Share2,
} from "lucide-react";

const transactionData: Record<
  string,
  {
    id: string;
    date: string;
    customer: string;
    items: { name: string; quantity: number; price: number }[];
    amountPaid: number;
  }
> = {
  "PRF-20261203-0004": {
    id: "PRF-20261203-0004",
    date: "3 December 2026 · 8:12 PM",
    customer: "Walk-in Customer",
    items: [{ name: "Ankara gown", quantity: 2, price: 25000 }],
    amountPaid: 50000,
  },
  "PRF-20261203-0003": {
    id: "PRF-20261203-0003",
    date: "3 December 2026 · 6:42 PM",
    customer: "Walk-in Customer",
    items: [
      { name: "Handbag", quantity: 1, price: 18000 },
      { name: "Sandals", quantity: 1, price: 12000 },
    ],
    amountPaid: 30000,
  },
  "PRF-20261202-0008": {
    id: "PRF-20261202-0008",
    date: "2 December 2026 · 4:18 PM",
    customer: "Walk-in Customer",
    items: [{ name: "Smart watch", quantity: 1, price: 85000 }],
    amountPaid: 50000,
  },
};

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default async function TransactionDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const transaction = transactionData[id];

  if (!transaction) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F9FAFB] px-5">
        <div className="w-full max-w-sm rounded-3xl border border-[#E5E7EB] bg-white p-7 text-center">
          <FileText className="mx-auto h-10 w-10 text-[#9CA3AF]" />

          <h1 className="mt-4 text-xl font-bold">
            Transaction not found
          </h1>

          <p className="mt-2 text-sm text-[#6B7280]">
            This transaction may have been removed or the reference number
            may be incorrect.
          </p>

          <Link
            href="/receipts"
            className="mt-6 inline-flex rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white"
          >
            Back to transactions
          </Link>
        </div>
      </main>
    );
  }

  const total = transaction.items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0,
  );

  const amountPaid = Math.min(transaction.amountPaid, total);
  const balance = Math.max(total - amountPaid, 0);

  const paymentStatus =
    amountPaid === 0
      ? "Unpaid"
      : amountPaid < total
        ? "Partially paid"
        : "Paid";

  const statusStyles =
    paymentStatus === "Paid"
      ? "bg-[#F0FDF4] text-[#15803D]"
      : paymentStatus === "Partially paid"
        ? "bg-[#FFF7ED] text-[#C2410C]"
        : "bg-[#FEF2F2] text-[#DC2626]";

  return (
    <main className="min-h-screen bg-[#F9FAFB] text-[#111827]">
      <div className="mx-auto min-h-screen w-full max-w-md px-5 pb-10">
        {/* Header */}
        <header className="flex items-center gap-3 py-7">
          <Link
            href="/receipts"
            aria-label="Back to transactions"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>

          <div className="flex-1">
            <h1 className="text-xl font-bold">
              Transaction details
            </h1>
            <p className="mt-0.5 text-xs text-[#6B7280]">
              Your private sales record
            </p>
          </div>
        </header>

        {/* Transaction Summary */}
        <section className="rounded-[24px] border border-[#E5E7EB] bg-white p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#6B7280]">
              PAYMENT STATUS
            </span>

            <span
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles}`}
            >
              {paymentStatus}
            </span>
          </div>

          <p className="mt-5 text-sm text-[#6B7280]">
            Total transaction value
          </p>

          <h2 className="mt-1 text-3xl font-bold tracking-tight">
            {formatCurrency(total)}
          </h2>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#F9FAFB] p-3">
              <p className="text-[11px] text-[#6B7280]">
                Amount paid
              </p>
              <p className="mt-1 text-sm font-bold text-[#15803D]">
                {formatCurrency(amountPaid)}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F9FAFB] p-3">
              <p className="text-[11px] text-[#6B7280]">
                Outstanding balance
              </p>
              <p className="mt-1 text-sm font-bold text-[#D97706]">
                {formatCurrency(balance)}
              </p>
            </div>
          </div>

          <div className="mt-5 border-t border-[#F0F1F3] pt-4">
            <p className="text-xs text-[#9CA3AF]">
              Transaction reference
            </p>
            <p className="mt-1 break-all text-sm font-semibold">
              {transaction.id}
            </p>

            <p className="mt-3 text-xs text-[#9CA3AF]">
              Date created
            </p>
            <p className="mt-1 text-sm font-medium">
              {transaction.date}
            </p>
          </div>
        </section>

        {/* Customer */}
        <section className="mt-5 rounded-[24px] border border-[#E5E7EB] bg-white p-5">
          <h2 className="text-base font-bold">
            Customer information
          </h2>

          <p className="mt-3 text-xs text-[#9CA3AF]">
            Customer name
          </p>
          <p className="mt-1 text-sm font-medium">
            {transaction.customer}
          </p>
        </section>

        {/* Items */}
        <section className="mt-5 rounded-[24px] border border-[#E5E7EB] bg-white p-5">
          <h2 className="text-base font-bold">
            Items purchased
          </h2>

          <div className="mt-4 space-y-4">
            {transaction.items.map((item, index) => (
              <div
                key={`${item.name}-${index}`}
                className="flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs text-[#9CA3AF]">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <p className="shrink-0 text-sm font-semibold">
                  {formatCurrency(item.quantity * item.price)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex justify-between border-t border-[#F0F1F3] pt-4 text-sm">
            <span className="text-[#6B7280]">
              Total
            </span>
            <span className="font-bold">
              {formatCurrency(total)}
            </span>
          </div>
        </section>

        {/* Generated Outputs */}
        <section className="mt-6">
          <div className="mb-3">
            <h2 className="text-lg font-bold tracking-tight">
              Your generated outputs
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
              Both outputs are created from this transaction. Choose the
              one you want to view or share.
            </p>
          </div>

          {/* Full Receipt */}
          <div className="rounded-[22px] border border-[#E5E7EB] bg-white p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                <FileText className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold">
                  Full Receipt
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
                  Your private financial receipt, including prices,
                  payment details and outstanding balance.
                </p>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <Link
                href={`/preview?transaction=${transaction.id}&mode=receipt`}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-3 py-3 text-xs font-semibold text-white"
              >
                <FileText className="h-4 w-4" />
                View receipt
              </Link>

              <button
                type="button"
                disabled
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3 py-3 text-xs font-semibold text-[#9CA3AF]"
                title="PDF download will be available in a future update"
              >
                <Download className="h-4 w-4" />
                Save PDF
              </button>
            </div>
          </div>

          {/* Marketing Post */}
          <div className="mt-3 rounded-[22px] border border-[#E5E7EB] bg-white p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#15803D]">
                <ImageIcon className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold">
                  Marketing Post
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
                  A branded purchase-evidence graphic showing the items
                  purchased, without private financial details.
                </p>
              </div>
            </div>

            <Link
              href={`/preview?transaction=${transaction.id}&mode=socialProof`}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#111827] px-3 py-3 text-xs font-semibold text-white"
            >
              <Share2 className="h-4 w-4" />
              Preview and share post
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}