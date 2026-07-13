import Link from "next/link";
import { createCategoryAction } from "../actions";
import { inputClass, labelClass, helpTextClass, buttonPrimaryClass, buttonSecondaryClass } from "@/components/admin/ui";

export default function NewCategoryPage() {
  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Add Category</h1>

      <form action={createCategoryAction} className="space-y-4">
        <div>
          <label htmlFor="label" className={labelClass}>
            Label
          </label>
          <input id="label" name="label" type="text" required placeholder="e.g. Retail & Sales" className={inputClass} />
          <p className={helpTextClass}>Its URL-safe ID is generated from this and can&apos;t be changed later.</p>
        </div>

        <div>
          <label htmlFor="shortLabel" className={labelClass}>
            Short Label
          </label>
          <input id="shortLabel" name="shortLabel" type="text" required placeholder="e.g. Retail" className={inputClass} />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" className={buttonPrimaryClass}>
            Create
          </button>
          <Link href="/admin/categories" className={buttonSecondaryClass}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
