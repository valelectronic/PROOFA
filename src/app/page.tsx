"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  ChevronRight,
  FileText,
  Plus,
  Receipt,
  Settings,
  ShoppingBag,
  Store,
  UserRound,
  TrendingUp,
  CalendarDays,
} from "lucide-react";

const dashboardStats = {
  todaySales: "₦185,000",
  outstanding: "₦35,000",
  totalTransactions: 1284,
  todayTransactions: 28,
};

const recentReceipts = [
  {
    id: "PRF-20261203-0004",
    items: "Ankara gown × 2",
    time: "Today · 8:12 PM",
    amount: "₦50,000",
    type: "Both outputs generated",
  },
  {
    id: "PRF-20261203-0003",
    items: "Handbag × 1 · Sandals × 1",
    time: "Today · 6:42 PM",
    amount: "₦30,000",
    type: "Both outputs generated",
  },
  {
    id: "PRF-20261202-0008",
    items: "Smart watch × 1",
    time: "Yesterday · 4:18 PM",
    amount: "₦85,000",
    type: "Both outputs generated",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F9FAFB] text-[#111827]">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-[#F9FAFB]">

        {/* HEADER */}
        <header className="flex items-center justify-between px-5 pb-4 pt-6">
          <div>
            <p className="text-sm font-medium text-[#6B7280]">
              Welcome back
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">
              Proofa
            </h1>
          </div>

          <Link
            href="/business"
            aria-label="Business profile"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E7EB] bg-white shadow-sm transition hover:bg-[#F3F4F6]"
          >
            <UserRound className="h-5 w-5 text-[#2563EB]" />
          </Link>
        </header>

        {/* SALES SUMMARY */}
        <section className="px-5">
          <div className="overflow-hidden rounded-[28px] bg-[#2563EB] p-6 text-white shadow-[0_14px_40px_rgba(37,99,235,0.18)]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-white/75">
                  Today's Sales
                </p>

                <h2 className="mt-2 text-3xl font-bold tracking-tight">
                  {dashboardStats.todaySales}
                </h2>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-8 flex items-end justify-between border-t border-white/15 pt-5">
              <div>
                <p className="text-xs font-medium text-white/65">
                  Outstanding Balance
                </p>

                <p className="mt-1 text-lg font-bold">
                  {dashboardStats.outstanding}
                </p>
              </div>

              <Link
                href="/receipts"
                className="flex items-center gap-1 text-sm font-semibold text-white/90 transition hover:text-white"
              >
                View activity
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* TRANSACTION STATISTICS */}
        <section className="px-5 pt-5">
          <div className="grid grid-cols-2 gap-3">

            {/* TOTAL TRANSACTIONS */}
            <div className="rounded-[22px] border border-[#E5E7EB] bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <Receipt className="h-5 w-5" />
                </div>

                <span className="text-[10px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                  All time
                </span>
              </div>

              <p className="mt-4 text-2xl font-bold tracking-tight text-[#111827]">
                {dashboardStats.totalTransactions.toLocaleString("en-NG")}
              </p>

              <p className="mt-1 text-xs font-medium text-[#6B7280]">
                Total transactions
              </p>

              <p className="mt-2 text-[10px] leading-4 text-[#9CA3AF]">
                All transactions recorded in Proofa
              </p>
            </div>

            {/* TODAY'S TRANSACTIONS */}
            <div className="rounded-[22px] border border-[#E5E7EB] bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#059669]">
                  <CalendarDays className="h-5 w-5" />
                </div>

                <span className="text-[10px] font-semibold uppercase tracking-wide text-[#059669]">
                  Today
                </span>
              </div>

              <p className="mt-4 text-2xl font-bold tracking-tight text-[#111827]">
                {dashboardStats.todayTransactions.toLocaleString("en-NG")}
              </p>

              <p className="mt-1 text-xs font-medium text-[#6B7280]">
                Today's transactions
              </p>

              <p className="mt-2 text-[10px] leading-4 text-[#9CA3AF]">
                Transactions recorded since midnight
              </p>
            </div>

          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section className="px-5 pt-7">
          <h2 className="text-lg font-bold tracking-tight">
            Quick actions
          </h2>

          <div className="mt-4 grid grid-cols-4 gap-3">

            <Link
              href="/create"
              className="group flex min-w-0 flex-col items-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#2563EB] bg-[#2563EB] text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)] transition group-hover:scale-105">
                <Plus className="h-5 w-5" />
              </div>

              <span className="mt-2 text-center text-xs font-semibold leading-4 text-[#2563EB]">
                Create Transaction
              </span>
            </Link>

            <Link
              href="/receipts"
              className="group flex min-w-0 flex-col items-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#2563EB] transition group-hover:border-[#BFDBFE] group-hover:bg-[#EFF6FF]">
                <Receipt className="h-5 w-5" />
              </div>

              <span className="mt-2 text-center text-xs font-medium leading-4 text-[#4B5563]">
                Transactions
              </span>
            </Link>

            <Link
              href="/marketing"
              className="group flex min-w-0 flex-col items-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#2563EB] transition group-hover:border-[#BFDBFE] group-hover:bg-[#EFF6FF]">
                <ShoppingBag className="h-5 w-5" />
              </div>

              <span className="mt-2 text-center text-xs font-medium leading-4 text-[#4B5563]">
                Marketing
              </span>
            </Link>

            <Link
              href="/business"
              className="group flex min-w-0 flex-col items-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#2563EB] transition group-hover:border-[#BFDBFE] group-hover:bg-[#EFF6FF]">
                <Store className="h-5 w-5" />
              </div>

              <span className="mt-2 text-center text-xs font-medium leading-4 text-[#4B5563]">
                Business
              </span>
            </Link>

          </div>
        </section>

        {/* RECENT TRANSACTIONS */}
        <section className="px-5 pb-28 pt-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold tracking-tight">
                Recent transactions
              </h2>

              <p className="mt-1 text-sm text-[#6B7280]">
                Your latest customer purchases
              </p>
            </div>

            <Link
              href="/receipts"
              className="flex items-center gap-1 text-sm font-semibold text-[#2563EB]"
            >
              See all
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-4 overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white">
            {recentReceipts.map((receipt, index) => (
              <Link
                key={receipt.id}
                href={`/receipts/${receipt.id}`}
                className={[
                  "flex items-center gap-4 px-4 py-4 transition hover:bg-[#F9FAFB]",
                  index !== recentReceipts.length - 1
                    ? "border-b border-[#F0F1F3]"
                    : "",
                ].join(" ")}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                  <Receipt className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <p className="truncate text-sm font-semibold text-[#111827]">
                      {receipt.items}
                    </p>

                    <p className="shrink-0 text-sm font-bold text-[#111827]">
                      {receipt.amount}
                    </p>
                  </div>

                  <div className="mt-1 flex items-center justify-between gap-3">
                    <p className="truncate text-xs text-[#6B7280]">
                      {receipt.time}
                    </p>

                    <span className="shrink-0 text-[10px] font-medium text-[#16A34A]">
                      {receipt.type}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* BOTTOM NAVIGATION */}
        <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-[#E5E7EB] bg-white/95 backdrop-blur-md">
          <div className="mx-auto grid max-w-md grid-cols-4 px-3 pb-[env(safe-area-inset-bottom)] pt-2">

            <Link
              href="/"
              className="flex flex-col items-center gap-1 py-2 text-[#2563EB]"
            >
              <FileText className="h-5 w-5" />
              <span className="text-[11px] font-semibold">
                Home
              </span>
            </Link>

            <Link
              href="/receipts"
              className="flex flex-col items-center gap-1 py-2 text-[#9CA3AF] transition hover:text-[#4B5563]"
            >
              <Receipt className="h-5 w-5" />
              <span className="text-[11px] font-medium">
                Transactions
              </span>
            </Link>

            <Link
              href="/create"
              className="flex flex-col items-center gap-1 py-2 text-[#2563EB]"
            >
              <div className="-mt-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-[0_8px_20px_rgba(37,99,235,0.22)]">
                <Plus className="h-6 w-6" />
              </div>

              <span className="text-[11px] font-semibold">
                Create
              </span>
            </Link>

            <Link
              href="/business"
              className="flex flex-col items-center gap-1 py-2 text-[#9CA3AF] transition hover:text-[#4B5563]"
            >
              <Settings className="h-5 w-5" />
              <span className="text-[11px] font-medium">
                Business
              </span>
            </Link>

          </div>
        </nav>

      </div>
    </main>
  );
}