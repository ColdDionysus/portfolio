import { getAllCategories } from "@/lib/db/categories";
import { getAdminSettingsView } from "@/lib/db/settings";
import { updateSettingsAction, sendTestEmailAction } from "./actions";
import {
  inputClass,
  labelClass,
  helpTextClass,
  buttonPrimaryClass,
  buttonSecondaryClass,
  successTextClass,
  errorTextClass,
} from "@/components/admin/ui";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; tested?: string; testError?: string }>;
}) {
  const [categories, settings, params] = await Promise.all([getAllCategories(), getAdminSettingsView(), searchParams]);

  return (
    <div className="max-w-xl space-y-10">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">Settings &amp; Email</h1>

        <form action={updateSettingsAction} className="space-y-4">
          <div>
            <label htmlFor="defaultLensCategory" className={labelClass}>
              Default lens on page load
            </label>
            <select
              id="defaultLensCategory"
              name="defaultLensCategory"
              defaultValue={settings.defaultLensCategory}
              className={inputClass}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <hr className="border-gray-200" />

          <div>
            <label htmlFor="gmailUser" className={labelClass}>
              Gmail sender address
            </label>
            <input
              id="gmailUser"
              name="gmailUser"
              type="email"
              defaultValue={settings.gmailUser}
              placeholder="you@gmail.com"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="gmailAppPassword" className={labelClass}>
              Gmail app password
            </label>
            <input id="gmailAppPassword" name="gmailAppPassword" type="password" placeholder="••••••••••••••••" className={inputClass} />
            <p className={helpTextClass}>
              {settings.gmailAppPasswordConfigured ? "Currently configured — leave blank to keep it." : "Not yet configured."}{" "}
              Generate one at Google Account → Security → 2-Step Verification → App passwords.
            </p>
          </div>

          {params.saved && <p className={successTextClass}>Saved.</p>}

          <button type="submit" className={buttonPrimaryClass}>
            Save
          </button>
        </form>
      </div>

      <div className="border-t border-gray-200 pt-6">
        <h2 className="text-sm font-semibold text-gray-900 mb-2">Test the contact form</h2>
        <p className={`${helpTextClass} mb-3`}>Sends a test email to the Gmail address above using the saved credentials.</p>
        <form action={sendTestEmailAction}>
          <button type="submit" className={buttonSecondaryClass}>
            Send Test Email
          </button>
        </form>
        {params.tested && <p className={`${successTextClass} mt-2`}>Test email sent — check the inbox.</p>}
        {params.testError && <p className={`${errorTextClass} mt-2`}>{params.testError}</p>}
      </div>
    </div>
  );
}
