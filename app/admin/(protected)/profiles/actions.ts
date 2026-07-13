"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { updateProfile } from "@/lib/db/profiles";

export async function updateProfileAction(category: string, formData: FormData): Promise<void> {
  await requireSession();

  const titleLine = String(formData.get("titleLine") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim();

  await updateProfile(category, { titleLine, summary });
  revalidatePath("/");
  revalidatePath("/admin/profiles");
  redirect("/admin/profiles");
}
