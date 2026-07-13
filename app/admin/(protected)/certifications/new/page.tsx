import Link from "next/link";
import { getAllCategories } from "@/lib/db/categories";
import { createCertificationAction } from "../actions";
import { inputClass, labelClass, helpTextClass, buttonPrimaryClass, buttonSecondaryClass } from "@/components/admin/ui";

export default async function NewCertificationPage() {
  const categories = await getAllCategories();

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Add Certification</h1>

      <form action={createCertificationAction} className="space-y-4">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input id="name" name="name" type="text" required className={inputClass} />
        </div>

        <div>
          <label htmlFor="detail" className={labelClass}>
            Detail <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <input id="detail" name="detail" type="text" placeholder="e.g. Valid to June 2029" className={inputClass} />
        </div>

        <div>
          <label htmlFor="categories" className={labelClass}>
            Relevant categories
          </label>
          <select id="categories" name="categories" multiple className={`${inputClass} h-32`}>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
          <p className={helpTextClass}>Cmd/Ctrl-click to select multiple. Highlighted on the matching CV/lens.</p>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" className={buttonPrimaryClass}>
            Create
          </button>
          <Link href="/admin/certifications" className={buttonSecondaryClass}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
