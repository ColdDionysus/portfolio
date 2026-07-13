"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { createAdditionalInfo, updateAdditionalInfo, deleteAdditionalInfo } from "@/lib/db/additionalInfo";

export async function createAdditionalInfoAction(formData: FormData): Promise<void> {
  await requireSession();
  const text = String(formData.get("text") ?? "").trim();
  if (!text) throw new Error("Text is required.");
  await createAdditionalInfo(text);
  revalidatePath("/");
  revalidatePath("/admin/additional-info");
  redirect("/admin/additional-info");
}

export async function updateAdditionalInfoAction(id: string, formData: FormData): Promise<void> {
  await requireSession();
  const text = String(formData.get("text") ?? "").trim();
  const order = Number(formData.get("order") ?? 0);
  if (!text) throw new Error("Text is required.");
  await updateAdditionalInfo(id, text, order);
  revalidatePath("/");
  revalidatePath("/admin/additional-info");
  redirect("/admin/additional-info");
}

export async function deleteAdditionalInfoAction(id: string): Promise<void> {
  await requireSession();
  await deleteAdditionalInfo(id);
  revalidatePath("/");
  revalidatePath("/admin/additional-info");
}
