"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { createCategory, updateCategory, deleteCategory } from "@/lib/db/categories";

export async function createCategoryAction(formData: FormData): Promise<void> {
  await requireSession();

  const label = String(formData.get("label") ?? "").trim();
  const shortLabel = String(formData.get("shortLabel") ?? "").trim();

  if (!label || !shortLabel) {
    throw new Error("Label and short label are required.");
  }

  await createCategory({ label, shortLabel });
  revalidatePath("/");
  revalidatePath("/admin/categories");
  redirect("/admin/categories");
}

export async function updateCategoryAction(id: string, formData: FormData): Promise<void> {
  await requireSession();

  const label = String(formData.get("label") ?? "").trim();
  const shortLabel = String(formData.get("shortLabel") ?? "").trim();
  const order = Number(formData.get("order") ?? 0);

  if (!label || !shortLabel) {
    throw new Error("Label and short label are required.");
  }

  await updateCategory(id, { label, shortLabel, order });
  revalidatePath("/");
  revalidatePath("/admin/categories");
  redirect("/admin/categories");
}

export async function deleteCategoryAction(id: string): Promise<void> {
  await requireSession();
  await deleteCategory(id);
  revalidatePath("/");
  revalidatePath("/admin/categories");
}
