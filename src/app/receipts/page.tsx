"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronRight,
  Plus,
  Receipt,
  Search,
} from "lucide-react";

const transactions = [
  {
    id: "PRF-20261203-0004",
    items: "Ankara gown × 2",
    date: "Today · 8:12 PM",
    amount: 50000,
    amountPaid: 50000,
  },
  {
    id: "PRF-20261203-0003",
    items: "Handbag × 1 · Sandals × 1",
    date: "Today · 6:42 PM",
    amount: 30000,
    amountPaid: 30000,
  },
  {
    id: "PRF-20261202-0008",
    items: "Smart watch × 1",
    date: "Yesterday · 4:18 PM",
    amount: 85000,
    amountPaid: 50000,
  },
  {
    id: "PRF-20261202-0007",
    items: "Body lotion × 3 · Face serum × 2",
    date: "Yesterday · 1:25 PM",
    amount: 42000,
    amountPaid: 42000,
  },
  {
    id: "PRF-20261201-0006",
    items: "Ladies handbag × 2",
    date: "1 Dec · 11:30 AM",
    amount: 36000,
    amountPaid: 36000,
  },
];

type PaymentStatus = "All" | "Paid" | "Partially paid" | "Unpaid";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

function getPaymentStatus(amount: number, amountPaid: number) {
  if (amountPaid <= 0) return "Unpaid";
  if (amountPaid < amount) return "Partially paid";
  return "Paid";
}

export default function ReceiptsPage() {
  const [activeFilter, setActiveFilter] =
    useState<PaymentStatus>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTransactions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return transactions.filter((transaction) => {
      const status = getPaymentStatus(
        transaction.amount,
        transaction.amountPaid,
      );

      const matchesFilter =
        activeFilter === "All" || status === activeFilter;

      const matchesSearch =
        transaction.id.toLowerCase().includes(query) ||
        transaction.items.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <main className="min-h-screen bg-[#F9FAFB] text-[#111827]">
      <div className="mx-auto min-h-screen w-full max-w-md bg-[#F9FAFB] pb-10">
        {/* Header */}
        <header className="flex items-center gap-3 px-5 pb-5 pt-7">
          <Link
            href="/"
            aria-label="Back to dashboard"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>

          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-bold tracking-tight">
              Transactions
            </h1>
            <p className="mt-0.5 text-xs text-[#6B7280]">
              Your business transaction history
            </p>
          </div>

          <Link
            href="/create"
            aria-label="Create transaction"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-sm"
          >
            <Plus className="h-5 w-5" />
          </Link>
        </header>

        {/* Summary */}
        <section className="px-5">
          <div className="rounded-[24px] border border-[#E5E7EB] bg-white p-5">
            <p className="text-sm font-medium text-[#6B7280]">
              Total transactions
            </p>

            <div className="mt-2 flex items-end justify-between">
              <h2 className="text-3xl font-bold tracking-tight">
                28
              </h2>

              <div className="rounded-full bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#2563EB]">
                All sales
              </div>
            </div>

            <div className="mt-4 border-t border-[#F0F1F3] pt-4">
              <p className="text-xs leading-relaxed text-[#6B7280]">
                Each transaction includes a private Full Receipt and a
                shareable Marketing Post. Both are generated from one
                transaction record.
              </p>
            </div>
          </div>
        </section>

        {/* Search */}
        <section className="px-5 pt-6">
          <div className="flex h-12 items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-4">
            <Search className="h-5 w-5 shrink-0 text-[#9CA3AF]" />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search transaction or item..."
              aria-label="Search transactions"
              className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#9CA3AF]"
            />
          </div>
        </section>

        {/* Payment Status Filters */}
        <section className="px-5 pt-5">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {(
              ["All", "Paid", "Partially paid", "Unpaid"] as PaymentStatus[]
            ).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeFilter === filter
                    ? "bg-[#2563EB] text-white"
                    : "border border-[#E5E7EB] bg-white text-[#6B7280]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </section>

        {/* Transaction List */}
        <section className="px-5 pb-10 pt-6">
          <div className="mb-4">
            <h2 className="text-lg font-bold tracking-tight">
              Recent transactions
            </h2>
            <p className="mt-1 text-xs text-[#6B7280]">
              {filteredTransactions.length} transactions displayed
            </p>
          </div>

          <div className="space-y-3">
            {filteredTransactions.map((transaction) => {
              const status = getPaymentStatus(
                transaction.amount,
                transaction.amountPaid,
              );

              const balance =
                transaction.amount - transaction.amountPaid;

              return (
                <Link
                  key={transaction.id}
                  href={`/receipts/${transaction.id}`}
                  className="block rounded-[22px] border border-[#E5E7EB] bg-white p-4 transition hover:border-[#BFDBFE] hover:shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                      <Receipt className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {transaction.items}
                          </p>

                          <p className="mt-1 text-[11px] text-[#9CA3AF]">
                            {transaction.id}
                          </p>
                        </div>

                        <ChevronRight className="h-4 w-4 shrink-0 text-[#9CA3AF]" />
                      </div>

                      <div className="mt-4 flex items-end justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold">
                            {formatCurrency(transaction.amount)}
                          </p>

                          <p className="mt-1 text-[11px] text-[#9CA3AF]">
                            {transaction.date}
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-1.5">
                          <span
                            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                              status === "Paid"
                                ? "bg-[#F0FDF4] text-[#15803D]"
                                : status === "Partially paid"
                                  ? "bg-[#FFF7ED] text-[#C2410C]"
                                  : "bg-[#FEF2F2] text-[#DC2626]"
                            }`}
                          >
                            {status}
                          </span>

                          {balance > 0 && (
                            <span className="text-[10px] text-[#6B7280]">
                              Balance: {formatCurrency(balance)}
                            </span>
                          )}

                          <span className="text-[10px] font-medium text-[#2563EB]">
                            View both outputs
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}

            {filteredTransactions.length === 0 && (
              <div className="rounded-[22px] border border-dashed border-[#D1D5DB] bg-white px-5 py-12 text-center">
                <Receipt className="mx-auto h-9 w-9 text-[#9CA3AF]" />

                <h3 className="mt-3 text-sm font-semibold">
                  No transactions found
                </h3>

                <p className="mt-1 text-xs text-[#6B7280]">
                  Try another search or select a different payment filter.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}