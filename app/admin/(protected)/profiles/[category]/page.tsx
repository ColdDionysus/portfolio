import Link from "next/link";
import { getAllCategories } from "@/lib/db/categories";
import { getAllProfiles } from "@/lib/db/profiles";
import { updateProfileAction } from "../actions";
import { inputClass, textareaClass, labelClass, buttonPrimaryClass, buttonSecondaryClass } from "@/components/admin/ui";
import { categoryLabel } from "@/lib/categoryLabel";

export default async function EditProfilePage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const [categories, profiles] = await Promise.all([getAllCategories(), getAllProfiles()]);
  const profile = profiles.find((p) => p.category === category);

  const updateWithCategory = updateProfileAction.bind(null, category);

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Edit Profile — {categoryLabel(categories, category)}</h1>

      <form action={updateWithCategory} className="space-y-4">
        <div>
          <label htmlFor="titleLine" className={labelClass}>
            Title line
          </label>
          <input
            id="titleLine"
            name="titleLine"
            type="text"
            defaultValue={profile?.titleLine}
            placeholder="e.g. System & Network Administrator | IT Support"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="summary" className={labelClass}>
            Summary
          </label>
          <textarea id="summary" name="summary" rows={8} defaultValue={profile?.summary} className={textareaClass} />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" className={buttonPrimaryClass}>
            Save
          </button>
          <Link href="/admin/profiles" className={buttonSecondaryClass}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
