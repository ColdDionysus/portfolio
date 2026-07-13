"use server";

import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { findAdminByEmail, verifyAdminCredentials, updateAdminPassword } from "@/lib/db/admins";

export async function changePasswordAction(formData: FormData): Promise<void> {
  const session = await requireSession();

  const currentPassword = String(formData.get("currentPassword") ?? "");
  const newPassword = String(formData.get("newPassword") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (!currentPassword || !newPassword) {
    redirect("/admin/account?error=" + encodeURIComponent("Fill in all fields."));
  }
  if (newPassword.length < 8) {
    redirect("/admin/account?error=" + encodeURIComponent("New password must be at least 8 characters."));
  }
  if (newPassword !== confirmPassword) {
    redirect("/admin/account?error=" + encodeURIComponent("New passwords don't match."));
  }

  const admin = await findAdminByEmail(session.email);
  if (!admin) {
    redirect("/admin/account?error=" + encodeURIComponent("Account not found."));
  }

  const verified = await verifyAdminCredentials(session.email, currentPassword);
  if (!verified) {
    redirect("/admin/account?error=" + encodeURIComponent("Current password is incorrect."));
  }

  await updateAdminPassword(admin.id, newPassword);
  redirect("/admin/account?saved=1");
}
