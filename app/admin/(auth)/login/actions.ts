"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { verifyAdminCredentials } from "@/lib/db/admins";
import { createSessionToken, setSessionCookie } from "@/lib/auth/session";
import { checkLoginRateLimit } from "@/lib/auth/rateLimit";

export interface LoginState {
  error?: string;
}

export async function loginAction(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Enter your email and password." };
  }

  const headersList = await headers();
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() || headersList.get("x-real-ip") || "unknown";

  const rate = checkLoginRateLimit(ip);
  if (!rate.allowed) {
    const minutes = Math.ceil((rate.retryAfterSeconds ?? 60) / 60);
    return { error: `Too many attempts. Try again in ${minutes} minute(s).` };
  }

  const admin = await verifyAdminCredentials(email, password);
  if (!admin) {
    return { error: "Invalid email or password." };
  }

  const token = await createSessionToken({ adminId: admin.id, email: admin.email });
  await setSessionCookie(token);
  redirect("/admin");
}
