"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { createEducation, updateEducation, deleteEducation, type EducationInput } from "@/lib/db/education";

function parseFormData(formData: FormData): EducationInput {
  const qualification = String(formData.get("qualification") ?? "").trim();
  const institution = String(formData.get("institution") ?? "").trim();
  const dates = String(formData.get("dates") ?? "").trim();
  const detail = String(formData.get("detail") ?? "").trim();

  if (!qualification || !dates) {
    throw new Error("Qualification and dates are required.");
  }

  return { qualification, institution, dates, detail: detail || undefined };
}

export async function createEducationAction(formData: FormData): Promise<void> {
  await requireSession();
  const data = parseFormData(formData);
  await createEducation(data);
  revalidatePath("/");
  revalidatePath("/admin/education");
  redirect("/admin/education");
}

export async function updateEducationAction(id: string, formData: FormData): Promise<void> {
  await requireSession();
  const data = parseFormData(formData);
  const order = Number(formData.get("order") ?? 0);
  await updateEducation(id, { ...data, order });
  revalidatePath("/");
  revalidatePath("/admin/education");
  redirect("/admin/education");
}

export async function deleteEducationAction(id: string): Promise<void> {
  await requireSession();
  await deleteEducation(id);
  revalidatePath("/");
  revalidatePath("/admin/education");
}
