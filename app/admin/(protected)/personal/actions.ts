"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { updatePersonal } from "@/lib/db/personal";

export async function updatePersonalAction(formData: FormData): Promise<void> {
  await requireSession();

  const name = String(formData.get("name") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const linkedin = String(formData.get("linkedin") ?? "").trim();

  if (!name) {
    throw new Error("Name is required.");
  }

  await updatePersonal({ name, location, phone, email, linkedin });
  revalidatePath("/");
  revalidatePath("/admin/personal");
  redirect("/admin/personal?saved=1");
}
