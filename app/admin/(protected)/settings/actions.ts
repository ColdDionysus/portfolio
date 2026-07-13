"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import nodemailer from "nodemailer";
import { requireSession } from "@/lib/auth/session";
import { updateDefaultLens, updateGmailSettings, getGmailCredentials } from "@/lib/db/settings";

export async function updateSettingsAction(formData: FormData): Promise<void> {
  await requireSession();

  const defaultLensCategory = String(formData.get("defaultLensCategory") ?? "").trim();
  const gmailUser = String(formData.get("gmailUser") ?? "").trim();
  const gmailAppPassword = String(formData.get("gmailAppPassword") ?? "").trim();

  if (defaultLensCategory) {
    await updateDefaultLens(defaultLensCategory);
  }
  await updateGmailSettings({ gmailUser, gmailAppPassword: gmailAppPassword || undefined });

  revalidatePath("/");
  revalidatePath("/admin/settings");
  redirect("/admin/settings?saved=1");
}

export async function sendTestEmailAction(): Promise<void> {
  await requireSession();

  const credentials = await getGmailCredentials();
  if (!credentials) {
    redirect("/admin/settings?testError=" + encodeURIComponent("Gmail is not configured yet."));
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: credentials.user, pass: credentials.appPassword },
  });

  let errorMessage: string | null = null;
  try {
    await transporter.sendMail({
      from: `"Portfolio Admin" <${credentials.user}>`,
      to: credentials.user,
      subject: "Test email from your portfolio admin dashboard",
      text: "If you're reading this, your Gmail settings are working correctly.",
    });
  } catch {
    errorMessage = "Failed to send test email. Check the app password and try again.";
  }

  if (errorMessage) {
    redirect("/admin/settings?testError=" + encodeURIComponent(errorMessage));
  }
  redirect("/admin/settings?tested=1");
}
