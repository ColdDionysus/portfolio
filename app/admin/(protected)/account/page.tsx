import { getSession } from "@/lib/auth/session";
import { changePasswordAction } from "./actions";
import { inputClass, labelClass, buttonPrimaryClass, successTextClass, errorTextClass } from "@/components/admin/ui";

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const [session, params] = await Promise.all([getSession(), searchParams]);

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-semibold text-gray-900 mb-1">Account</h1>
      <p className="text-sm text-gray-500 mb-6">Signed in as {session?.email}.</p>

      <form action={changePasswordAction} className="space-y-4">
        <div>
          <label htmlFor="currentPassword" className={labelClass}>
            Current password
          </label>
          <input
            id="currentPassword"
            name="currentPassword"
            type="password"
            required
            autoComplete="current-password"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="newPassword" className={labelClass}>
            New password
          </label>
          <input
            id="newPassword"
            name="newPassword"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="confirmPassword" className={labelClass}>
            Confirm new password
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            className={inputClass}
          />
        </div>

        {params.saved && <p className={successTextClass}>Password updated.</p>}
        {params.error && <p className={errorTextClass}>{params.error}</p>}

        <button type="submit" className={buttonPrimaryClass}>
          Update Password
        </button>
      </form>
    </div>
  );
}
