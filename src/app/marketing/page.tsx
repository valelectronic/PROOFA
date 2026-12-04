"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronRight,
  Image as ImageIcon,
  MessageCircle,
  Palette,
  Plus,
  Settings2,
  Share2,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const marketingPosts = [
  {
    id: "POST-001",
    transactionId: "PRF-20261203-0001",
    date: "4 Dec 2026",
    items: ["Ankara gown × 2", "Handbag × 1", "Sandals × 1"],
    message: "I bought from Uche Boutique, she no dey disappoint!",
  },
  {
    id: "POST-002",
    transactionId: "PRF-20261202-0002",
    date: "3 Dec 2026",
    items: ["Wig × 1", "Hair accessories × 2"],
    message: "Quality hair, beautiful results. No dulling!",
  },
  {
    id: "POST-003",
    transactionId: "PRF-20261201-0003",
    date: "2 Dec 2026",
    items: ["Designer handbag × 1"],
    message: "Original quality. Thank you for buying!",
  },
];

const headerMessages = [
  "I bought from Uche Boutique, she no dey disappoint!",
  "Original quality only. No fake, no wahala.",
  "Thank you for supporting my business!",
  "See you next time. No dulling!",
];

export default function MarketingPage() {
  const [activeTab, setActiveTab] = useState<"posts" | "design">("posts");
  const [selectedMessage, setSelectedMessage] = useState(headerMessages[0]);
  const [customMessage, setCustomMessage] = useState("");

  const displayedMessage = customMessage.trim() || selectedMessage;

  return (
    <main className="min-h-screen bg-[#F9FAFB] pb-24 text-[#111827]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-gray-600"
          >
            <ArrowLeft size={18} />
            Dashboard
          </Link>

          <h1 className="text-base font-bold">Marketing</h1>

          <Link
            href="/business"
            aria-label="Business settings"
            className="rounded-full border border-gray-200 p-2 text-gray-600"
          >
            <Settings2 size={19} />
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-6">
        <section className="rounded-3xl bg-[#111111] p-6 text-white">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#CCFF00] text-black">
            <Sparkles size={23} />
          </div>

          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
            Proofa Marketing
          </p>

          <h2 className="mt-2 text-2xl font-bold">
            Turn every sale into proof.
          </h2>

          <p className="mt-2 max-w-md text-sm leading-6 text-gray-300">
            Create branded purchase-evidence posts that customers can share
            with their friends and followers.
          </p>

          <Link
            href="/create"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#CCFF00] px-5 py-3 text-sm font-bold text-black"
          >
            <Plus size={18} />
            Create Transaction
          </Link>
        </section>

        <section className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-4">
            <div className="flex items-center gap-2 text-gray-500">
              <ImageIcon size={17} />
              <span className="text-xs">Generated posts</span>
            </div>
            <p className="mt-3 text-2xl font-bold">28</p>
            <p className="mt-1 text-xs text-gray-400">Demo figure</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-4">
            <div className="flex items-center gap-2 text-gray-500">
              <Share2 size={17} />
              <span className="text-xs">Ready to share</span>
            </div>
            <p className="mt-3 text-2xl font-bold">28</p>
            <p className="mt-1 text-xs text-gray-400">Demo figure</p>
          </div>
        </section>

        <div className="mt-7 grid grid-cols-2 rounded-xl border border-gray-200 bg-white p-1">
          <button
            onClick={() => setActiveTab("posts")}
            className={`rounded-lg py-3 text-sm font-semibold ${
              activeTab === "posts"
                ? "bg-[#111111] text-white"
                : "text-gray-500"
            }`}
          >
            Generated Posts
          </button>

          <button
            onClick={() => setActiveTab("design")}
            className={`rounded-lg py-3 text-sm font-semibold ${
              activeTab === "design"
                ? "bg-[#111111] text-white"
                : "text-gray-500"
            }`}
          >
            Marketing Design
          </button>
        </div>

        {activeTab === "posts" ? (
          <section className="mt-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold">Your marketing posts</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Purchase evidence generated from your transactions.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {marketingPosts.map((post) => (
                <article
                  key={post.id}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
                >
                  <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                    <div>
                      <p className="text-sm font-bold">{post.transactionId}</p>
                      <p className="mt-1 text-xs text-gray-400">{post.date}</p>
                    </div>

                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                      Generated
                    </span>
                  </div>

                  <div className="m-4 rounded-2xl border border-gray-200 bg-[#F9FAFB] p-5">
                    <div className="text-center">
                      <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
                        Uche Boutique
                      </p>

                      <div className="mx-auto my-3 h-1 w-12 rounded-full bg-[#CCFF00]" />

                      <p className="text-lg font-black">
                        VERIFIED PURCHASE PROOF
                      </p>

                      <p className="mt-3 text-sm font-semibold">
                        {post.message}
                      </p>
                    </div>

                    <div className="my-5 rounded-xl bg-white p-4">
                      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                        Items purchased
                      </p>

                      <div className="space-y-3">
                        {post.items.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2 text-sm"
                          >
                            <Check size={15} className="text-green-600" />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>

                    <p className="text-center text-xs text-gray-400">
                      Purchase reference: {post.transactionId}
                    </p>

                    <p className="mt-3 text-center text-xs font-semibold">
                      Powered by Proofa
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 px-4 pb-4">
                    <Link
                      href={`/preview?transaction=${post.transactionId}&mode=socialProof`}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 py-3 text-sm font-semibold"
                    >
                      Preview
                      <ArrowUpRight size={16} />
                    </Link>

                    <button
                      disabled
                      className="flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-gray-100 py-3 text-sm font-semibold text-gray-400"
                    >
                      <Share2 size={16} />
                      Share
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : (
          <section className="mt-6">
            <div className="mb-5">
              <h3 className="text-lg font-bold">Marketing design</h3>
              <p className="mt-1 text-sm text-gray-500">
                Customise the message displayed on your purchase-evidence
                posts.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="mb-4 flex items-center gap-2">
                <MessageCircle size={19} />
                <h4 className="font-bold">Choose your header message</h4>
              </div>

              <div className="space-y-3">
                {headerMessages.map((message) => (
                  <button
                    key={message}
                    onClick={() => {
                      setSelectedMessage(message);
                      setCustomMessage("");
                    }}
                    className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm ${
                      selectedMessage === message && !customMessage
                        ? "border-[#111111] bg-gray-50"
                        : "border-gray-200"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        selectedMessage === message && !customMessage
                          ? "border-[#111111] bg-[#111111] text-white"
                          : "border-gray-300"
                      }`}
                    >
                      {selectedMessage === message && !customMessage && (
                        <Check size={13} />
                      )}
                    </span>

                    {message}
                  </button>
                ))}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="custom-message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Write your own message
                </label>

                <textarea
                  id="custom-message"
                  value={customMessage}
                  onChange={(event) => setCustomMessage(event.target.value)}
                  placeholder="Write a message that represents your business..."
                  rows={3}
                  className="w-full rounded-xl border border-gray-200 p-4 text-sm outline-none focus:border-gray-500"
                />
              </div>

              <div className="mt-5 rounded-2xl bg-[#F9FAFB] p-4">
                <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                  <Palette size={15} />
                  Message preview
                </div>

                <p className="text-center text-base font-semibold">
                  {displayedMessage}
                </p>
              </div>

              <Link
                href="/business"
                className="mt-5 flex items-center justify-between rounded-xl border border-gray-200 p-4"
              >
                <div className="flex items-center gap-3">
                  <ShoppingBag size={19} />
                  <div>
                    <p className="text-sm font-semibold">Business branding</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Manage your logo, colours and business details.
                    </p>
                  </div>
                </div>

                <ChevronRight size={18} className="text-gray-400" />
              </Link>

              <button
                disabled
                className="mt-5 w-full cursor-not-allowed rounded-xl bg-gray-200 py-4 text-sm font-bold text-gray-500"
              >
                Save Design Preferences
              </button>

              <p className="mt-3 text-center text-xs text-gray-400">
                Saving these preferences will be connected to your business
                profile.
              </p>
            </div>
          </section>
        )}
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-gray-200 bg-white">
        <div className="mx-auto grid max-w-5xl grid-cols-4 px-2 py-3">
          <Link
            href="/"
            className="flex flex-col items-center gap-1 text-xs text-gray-500"
          >
            <ArrowLeft size={19} />
            Home
          </Link>

          <Link
            href="/receipts"
            className="flex flex-col items-center gap-1 text-xs text-gray-500"
          >
            <ShoppingBag size={19} />
            Transactions
          </Link>

          <Link
            href="/create"
            className="flex flex-col items-center gap-1 text-xs text-gray-500"
          >
            <Plus size={20} />
            Create
          </Link>

          <Link
            href="/business"
            className="flex flex-col items-center gap-1 text-xs text-gray-500"
          >
            <Settings2 size={19} />
            Business
          </Link>
        </div>
      </nav>
    </main>
  );
}