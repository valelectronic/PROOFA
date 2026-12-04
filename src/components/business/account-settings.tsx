import {
  ChevronRight,
  ShieldCheck,
  UserRound,
} from "lucide-react";

export default function AccountSettings() {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100">
          <UserRound className="h-5 w-5 text-gray-700" />
        </div>

        <div>
          <h2 className="font-semibold text-gray-900">Account</h2>
          <p className="text-sm text-gray-500">
            Your Proofa account and security settings.
          </p>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        <button
          type="button"
          className="flex w-full items-center justify-between py-4 text-left"
        >
          <div>
            <p className="text-sm font-medium text-gray-900">
              Personal profile
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Manage your name and account details.
            </p>
          </div>

          <ChevronRight className="h-5 w-5 text-gray-400" />
        </button>

        <button
          type="button"
          className="flex w-full items-center justify-between py-4 text-left"
        >
          <div>
            <p className="text-sm font-medium text-gray-900">
              Password and security
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Manage your account security.
            </p>
          </div>

          <ChevronRight className="h-5 w-5 text-gray-400" />
        </button>
      </div>

      <div className="mt-4 flex gap-3 rounded-xl bg-emerald-50 p-4">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />

        <div>
          <p className="text-sm font-semibold text-emerald-900">
            Your transaction data is private
          </p>
          <p className="mt-1 text-sm leading-5 text-emerald-800">
            Your private transaction records are separate from the marketing
            graphics you share with customers.
          </p>
        </div>
      </div>
    </section>
  );
}