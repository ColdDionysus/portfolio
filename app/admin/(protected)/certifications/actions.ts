"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import {
  createCertification,
  updateCertification,
  deleteCertification,
  type CertificationInput,
} from "@/lib/db/certifications";

function parseFormData(formData: FormData): CertificationInput {
  const name = String(formData.get("name") ?? "").trim();
  const detail = String(formData.get("detail") ?? "").trim();
  const categories = formData.getAll("categories").map(String);

  if (!name) {
    throw new Error("Name is required.");
  }

  return { name, detail: detail || undefined, categories };
}

export async function createCertificationAction(formData: FormData): Promise<void> {
  await requireSession();
  const data = parseFormData(formData);
  await createCertification(data);
  revalidatePath("/");
  revalidatePath("/admin/certifications");
  redirect("/admin/certifications");
}

export async function updateCertificationAction(id: string, formData: FormData): Promise<void> {
  await requireSession();
  const data = parseFormData(formData);
  const order = Number(formData.get("order") ?? 0);
  await updateCertification(id, { ...data, order });
  revalidatePath("/");
  revalidatePath("/admin/certifications");
  redirect("/admin/certifications");
}

export async function deleteCertificationAction(id: string): Promise<void> {
  await requireSession();
  await deleteCertification(id);
  revalidatePath("/");
  revalidatePath("/admin/certifications");
}
