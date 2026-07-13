import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllCategories } from "@/lib/db/categories";
import { updateCategoryAction } from "../actions";
import { inputClass, labelClass, helpTextClass, buttonPrimaryClass, buttonSecondaryClass } from "@/components/admin/ui";

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const categories = await getAllCategories();
  const category = categories.find((c) => c.id === id);
  if (!category) notFound();

  const updateWithId = updateCategoryAction.bind(null, id);

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Edit Category</h1>

      <form action={updateWithId} className="space-y-4">
        <div>
          <label className={labelClass}>ID (slug)</label>
          <input type="text" disabled value={category.id} className={`${inputClass} bg-gray-100 text-gray-500`} />
          <p className={helpTextClass}>Can&apos;t be changed — other content references it.</p>
        </div>

        <div>
          <label htmlFor="label" className={labelClass}>
            Label
          </label>
          <input id="label" name="label" type="text" required defaultValue={category.label} className={inputClass} />
        </div>

        <div>
          <label htmlFor="shortLabel" className={labelClass}>
            Short Label
          </label>
          <input id="shortLabel" name="shortLabel" type="text" required defaultValue={category.shortLabel} className={inputClass} />
        </div>

        <div>
          <label htmlFor="order" className={labelClass}>
            Display order
          </label>
          <input id="order" name="order" type="number" defaultValue={category.order} className={inputClass} />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" className={buttonPrimaryClass}>
            Save
          </button>
          <Link href="/admin/categories" className={buttonSecondaryClass}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
