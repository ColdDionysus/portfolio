"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { createSkillGroup, updateSkillGroup, deleteSkillGroup, type SkillGroupInput } from "@/lib/db/skills";

function parseItems(raw: string): string[] {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseFormData(formData: FormData): SkillGroupInput {
  const title = String(formData.get("title") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const items = parseItems(String(formData.get("items") ?? ""));

  if (!title || !category) {
    throw new Error("Title and category are required.");
  }

  return { title, category, items };
}

export async function createSkillGroupAction(formData: FormData): Promise<void> {
  await requireSession();
  const data = parseFormData(formData);
  await createSkillGroup(data);
  revalidatePath("/");
  revalidatePath("/admin/skills");
  redirect("/admin/skills");
}

export async function updateSkillGroupAction(id: string, formData: FormData): Promise<void> {
  await requireSession();
  const data = parseFormData(formData);
  const order = Number(formData.get("order") ?? 0);
  await updateSkillGroup(id, { ...data, order });
  revalidatePath("/");
  revalidatePath("/admin/skills");
  redirect("/admin/skills");
}

export async function deleteSkillGroupAction(id: string): Promise<void> {
  await requireSession();
  await deleteSkillGroup(id);
  revalidatePath("/");
  revalidatePath("/admin/skills");
}
