"use client";

import { getReceiptThemeStyles } from "@/lib/receipt-theme-styles";
import { numberToWords } from "@/lib/receipt-preview-content";

import type {
  ReceiptCategory,
  BusinessBranding,
} from "@/config/receipt-themes";

export interface ReceiptItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

export interface ReceiptPrivacySettings {
  showItemPrices: boolean;
  showTotal: boolean;
  showBalance: boolean;
}

export interface ReceiptBranding extends BusinessBranding {
  phoneNumber?: string;
  address?: string;
  signatureUrl?: string | null;
}

interface ReceiptPreviewProps {
  category: ReceiptCategory;
  branding: ReceiptBranding;
  mode?: "receipt" | "socialProof";
  receiptNumber?: string;
  date?: string;
  customerName?: string;
  items: ReceiptItem[];
  amountPaid?: number;
  balance?: number;
  headerMessage?: string;
  customerReview?: string;
  privacy?: Partial<ReceiptPrivacySettings>;
  verificationUrl?: string;
}

const DEFAULT_PRIVACY: ReceiptPrivacySettings = {
  showItemPrices: true,
  showTotal: true,
  showBalance: true,
};

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function BusinessLogo({
  branding,
}: {
  branding: ReceiptBranding;
}) {
  if (branding.logoUrl) {
    return (
      <img
        src={branding.logoUrl}
        alt={`${branding.businessName} logo`}
        className="mx-auto mb-4 h-20 w-20 rounded-full object-cover"
      />
    );
  }

  return (
    <div
      className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full text-3xl font-bold text-white"
      style={{ backgroundColor: branding.brandColor }}
    >
      {branding.businessName.charAt(0).toUpperCase() || "P"}
    </div>
  );
}

function BusinessHeader({
  branding,
  theme,
  mode,
}: {
  branding: ReceiptBranding;
  theme: ReturnType<typeof getReceiptThemeStyles>;
  mode: "receipt" | "socialProof";
}) {
  const isSocialProof = mode === "socialProof";

  return (
    <header
      className={`px-5 text-center ${
        isSocialProof ? "py-9" : "py-7"
      }`}
      style={{
        backgroundColor: theme.surfaceColor,
        borderBottom: `1px solid ${theme.borderColor}`,
      }}
    >
      <BusinessLogo branding={branding} />

      <h2
        className={`${isSocialProof ? "text-2xl" : "text-xl"} font-bold`}
        style={{ color: theme.primaryColor }}
      >
        {branding.businessName || "Your Business Name"}
      </h2>

      <div
        className="mt-3 flex flex-col gap-1 text-xs"
        style={{ color: theme.mutedTextColor }}
      >
        {branding.address && <p>{branding.address}</p>}
        {branding.phoneNumber && <p>{branding.phoneNumber}</p>}
      </div>

      {!isSocialProof && (
        <p
          className="mt-3 text-xs font-semibold tracking-[0.2em]"
          style={{ color: theme.mutedTextColor }}
        >
          SALES RECEIPT
        </p>
      )}
    </header>
  );
}

function ReceiptItems({
  items,
  theme,
  showPrices,
}: {
  items: ReceiptItem[];
  theme: ReturnType<typeof getReceiptThemeStyles>;
  showPrices: boolean;
}) {
  return (
    <section className="mx-4 mb-5 overflow-hidden rounded-lg">
      <table
        className="w-full table-fixed border-collapse text-left text-xs"
        style={{
          backgroundColor: theme.surfaceColor,
          border: `1px solid ${theme.borderColor}`,
        }}
      >
        <thead>
          <tr
            style={{
              backgroundColor: theme.primaryColor,
              color: "#FFFFFF",
            }}
          >
            <th className="px-3 py-3 font-semibold">Item</th>
            <th className="w-[22%] px-2 py-3 text-center font-semibold">
              Qty
            </th>

            {showPrices && (
              <>
                <th className="w-[25%] px-2 py-3 text-right font-semibold">
                  Price
                </th>
                <th className="w-[25%] px-2 py-3 text-right font-semibold">
                  Total
                </th>
              </>
            )}
          </tr>
        </thead>

        <tbody>
          {items.length > 0 ? (
            items.map((item, index) => (
              <tr
                key={item.id}
                style={{
                  borderBottom:
                    index !== items.length - 1
                      ? `1px solid ${theme.borderColor}`
                      : "none",
                }}
              >
                <td className="break-words px-3 py-3 font-medium">
                  {item.name}
                </td>

                <td className="px-2 py-3 text-center">
                  {item.quantity}
                </td>

                {showPrices && (
                  <>
                    <td
                      className="px-2 py-3 text-right"
                      style={{ color: theme.mutedTextColor }}
                    >
                      {formatCurrency(item.unitPrice)}
                    </td>

                    <td className="px-2 py-3 text-right font-semibold">
                      {formatCurrency(
                        item.quantity * item.unitPrice
                      )}
                    </td>
                  </>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={showPrices ? 4 : 2}
                className="px-3 py-6 text-center"
                style={{ color: theme.mutedTextColor }}
              >
                No items added yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}

function ReceiptPaymentSummary({
  total,
  paid,
  balance,
  settings,
  theme,
}: {
  total: number;
  paid: number;
  balance: number;
  settings: ReceiptPrivacySettings;
  theme: ReturnType<typeof getReceiptThemeStyles>;
}) {
  return (
    <section className="space-y-3 px-5 pb-6 text-sm">
      {settings.showTotal && (
        <>
          <div
            className="flex justify-between border-t pt-3 text-base font-bold"
            style={{ borderColor: theme.borderColor }}
          >
            <span>Total Amount</span>
            <span style={{ color: theme.primaryColor }}>
              {formatCurrency(total)}
            </span>
          </div>

          <p
            className="text-right text-[10px] italic"
            style={{ color: theme.mutedTextColor }}
          >
            {numberToWords(total)}
          </p>
        </>
      )}

      <div className="flex justify-between">
        <span style={{ color: theme.mutedTextColor }}>
          Amount Paid
        </span>
        <span className="font-medium">
          {formatCurrency(paid)}
        </span>
      </div>

      {settings.showBalance && (
        <div
          className="flex justify-between border-t pt-3"
          style={{ borderColor: theme.borderColor }}
        >
          <span style={{ color: theme.mutedTextColor }}>
            Balance Due
          </span>
          <span className="font-semibold">
            {formatCurrency(balance)}
          </span>
        </div>
      )}
    </section>
  );
}

function ReceiptFooter({
  branding,
  theme,
  verificationUrl,
  receiptNumber,
  mode,
}: {
  branding: ReceiptBranding;
  theme: ReturnType<typeof getReceiptThemeStyles>;
  verificationUrl?: string;
  receiptNumber?: string;
  mode: "receipt" | "socialProof";
}) {
  return (
    <footer
      className="flex items-end justify-between gap-4 px-5 py-6"
      style={{
        backgroundColor: theme.surfaceColor,
        borderTop: `1px solid ${theme.borderColor}`,
      }}
    >
      <div className="min-w-0 text-center">
        {branding.signatureUrl ? (
          <img
            src={branding.signatureUrl}
            alt="Authorised signature"
            className="mx-auto h-10 max-w-28 object-contain"
          />
        ) : (
          <div
            className="h-10 w-24 border-b border-dashed"
            style={{ borderColor: theme.mutedTextColor }}
          />
        )}

        <p
          className="mt-1 text-[10px]"
          style={{ color: theme.mutedTextColor }}
        >
          Authorised Signature
        </p>
      </div>

      <div className="text-center">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-lg border text-[9px] font-semibold"
          style={{
            borderColor: theme.borderColor,
            color: theme.mutedTextColor,
          }}
        >
          {verificationUrl ? "QR PENDING" : "PROOFA"}
        </div>

        <p
          className="mt-1 text-[10px]"
          style={{ color: theme.mutedTextColor }}
        >
          Scan to Verify
        </p>
        {mode === "socialProof" && receiptNumber && (
          <p
            className="mt-1 text-[9px] font-semibold tracking-wider"
            style={{ color: theme.mutedTextColor }}
          >
            REF: {receiptNumber}
          </p>
        )}
      </div>
    </footer>
  );
}

export function ReceiptPreview({
  category,
  branding,
  mode = "receipt",
  receiptNumber,
  date,
  customerName,
  items,
  amountPaid,
  balance,
  headerMessage,
  customerReview,
  privacy,
  verificationUrl,
}: ReceiptPreviewProps) {
  const theme = getReceiptThemeStyles(category);
  const isSocialProof = mode === "socialProof";

  const settings = {
    ...DEFAULT_PRIVACY,
    ...privacy,
  };

  const total = items.reduce(
    (sum, item) =>
      sum + item.quantity * item.unitPrice,
    0
  );

  const paid = amountPaid ?? total;
  const outstandingBalance =
    balance ?? Math.max(total - paid, 0);

  return (
    <article
      className="relative mx-auto w-full max-w-[420px] overflow-hidden shadow-lg"
      style={{
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        borderRadius: theme.borderRadius,
        fontFamily: theme.bodyFontFamily,
      }}
    >
      <BusinessHeader
        branding={branding}
        theme={theme}
        mode={mode}
      />

      {isSocialProof ? (
        <section className="px-6 py-8 text-center">
          <p
            className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em]"
            style={{ color: theme.mutedTextColor }}
          >
            VERIFIED PURCHASE PROOF
          </p>

          {headerMessage && (
            <h3
              className="mb-6 text-xl font-bold leading-relaxed"
              style={{
                color: theme.primaryColor,
                fontFamily: theme.headingFontFamily,
              }}
            >
              “{headerMessage}”
            </h3>
          )}

          <div className="mx-auto max-w-[280px] text-left">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr
                  className="border-b"
                  style={{ borderColor: theme.borderColor }}
                >
                  <th
                    className="pb-2 text-left font-semibold"
                    style={{ color: theme.mutedTextColor }}
                  >
                    Item
                  </th>
                  <th
                    className="pb-2 text-right font-semibold"
                    style={{ color: theme.mutedTextColor }}
                  >
                    Qty
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b last:border-0"
                    style={{ borderColor: theme.borderColor }}
                  >
                    <td className="break-words py-3 pr-3 font-medium">
                      {item.name}
                    </td>
                    <td className="py-3 text-right font-bold">
                      {item.quantity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {items.length === 0 && (
              <p
                className="py-4 text-center text-xs"
                style={{ color: theme.mutedTextColor }}
              >
                No items added yet.
              </p>
            )}
          </div>

          {customerReview?.trim() && (
            <div
              className="mx-auto mt-6 max-w-[300px] rounded-lg p-4 text-left"
              style={{
                backgroundColor: theme.surfaceColor,
                border: `1px solid ${theme.borderColor}`,
              }}
            >
              <p
                className="text-xs italic leading-relaxed"
                style={{ color: theme.mutedTextColor }}
              >
                “{customerReview.trim()}”
              </p>
            </div>
          )}

          <div
            className="mx-auto mt-6 h-1 w-14 rounded-full"
            style={{ backgroundColor: theme.accentColor }}
          />
          <p
            className="mt-4 text-[10px] font-medium"
            style={{ color: theme.mutedTextColor }}
          >
            Thank you for supporting our business.
          </p>
        </section>
      ) : (
        <>
          {headerMessage && (
            <section className="px-5 pt-5 text-center">
              <p
                className="text-sm font-semibold italic"
                style={{
                  color: theme.primaryColor,
                  fontFamily: theme.headingFontFamily,
                }}
              >
                {headerMessage}
              </p>
            </section>
          )}

          <section className="space-y-2 px-5 py-5 text-sm">
            {receiptNumber && (
              <div className="flex justify-between gap-3">
                <span style={{ color: theme.mutedTextColor }}>
                  Receipt No.
                </span>
                <span className="font-semibold">
                  {receiptNumber}
                </span>
              </div>
            )}

            {date && (
              <div className="flex justify-between gap-3">
                <span style={{ color: theme.mutedTextColor }}>
                  Date
                </span>
                <span>{date}</span>
              </div>
            )}

            {customerName && (
              <div className="flex justify-between gap-3">
                <span style={{ color: theme.mutedTextColor }}>
                  Customer
                </span>
                <span className="font-semibold">
                  {customerName}
                </span>
              </div>
            )}
          </section>

          <ReceiptItems
            items={items}
            theme={theme}
            showPrices={settings.showItemPrices}
          />

          <ReceiptPaymentSummary
            total={total}
            paid={paid}
            balance={outstandingBalance}
            settings={settings}
            theme={theme}
          />
        </>
      )}

      <ReceiptFooter
        branding={branding}
        theme={theme}
        verificationUrl={verificationUrl}
        receiptNumber={receiptNumber}
        mode={mode}
      />
    </article>
  );
}