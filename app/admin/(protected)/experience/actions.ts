"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { createExperience, updateExperience, deleteExperience, type ExperienceInput } from "@/lib/db/experience";

function parseBullets(raw: string): string[] {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseFormData(formData: FormData): ExperienceInput {
  const category = String(formData.get("category") ?? "").trim();
  const role = String(formData.get("role") ?? "").trim();
  const employer = String(formData.get("employer") ?? "").trim();
  const dates = String(formData.get("dates") ?? "").trim();
  const bullets = parseBullets(String(formData.get("bullets") ?? ""));
  const isPlaceholder = formData.get("isPlaceholder") === "on";

  if (!category || !role || !employer || !dates) {
    throw new Error("Category, role, employer, and dates are required.");
  }

  return { category, role, employer, dates, bullets, isPlaceholder };
}

export async function createExperienceAction(formData: FormData): Promise<void> {
  await requireSession();
  const data = parseFormData(formData);
  await createExperience(data);
  revalidatePath("/");
  revalidatePath("/admin/experience");
  redirect("/admin/experience");
}

export async function updateExperienceAction(id: string, formData: FormData): Promise<void> {
  await requireSession();
  const data = parseFormData(formData);
  const order = Number(formData.get("order") ?? 0);
  await updateExperience(id, { ...data, order });
  revalidatePath("/");
  revalidatePath("/admin/experience");
  redirect("/admin/experience");
}

export async function deleteExperienceAction(id: string): Promise<void> {
  await requireSession();
  await deleteExperience(id);
  revalidatePath("/");
  revalidatePath("/admin/experience");
}
