import Link from "next/link";
import { getAllCategories } from "@/lib/db/categories";
import { deleteCategoryAction } from "./actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { buttonPrimaryClass, buttonSecondaryClass, tableWrapClass, thClass, tdClass, helpTextClass } from "@/components/admin/ui";

export default async function CategoriesListPage() {
  const categories = await getAllCategories();

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Categories / Tabs</h1>
          <p className={helpTextClass}>These are the recruiter lens tabs on the homepage. Set the default lens on the Settings page.</p>
        </div>
        <Link href="/admin/categories/new" className={buttonPrimaryClass}>
          Add Category
        </Link>
      </div>

      <div className={`${tableWrapClass} mt-4`}>
        <table className="w-full">
          <thead className="border-b border-gray-200">
            <tr>
              <th className={thClass}>ID (slug)</th>
              <th className={thClass}>Label</th>
              <th className={thClass}>Short Label</th>
              <th className={thClass}>Order</th>
              <th className={thClass}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {categories.map((category) => (
              <tr key={category.id}>
                <td className={tdClass}>
                  <code className="text-xs">{category.id}</code>
                </td>
                <td className={tdClass}>{category.label}</td>
                <td className={tdClass}>{category.shortLabel}</td>
                <td className={tdClass}>{category.order}</td>
                <td className={tdClass}>
                  <div className="flex items-center gap-2">
                    <Link href={`/admin/categories/${category.id}`} className={buttonSecondaryClass}>
                      Edit
                    </Link>
                    <DeleteButton
                      action={deleteCategoryAction.bind(null, category.id)}
                      confirmMessage={`Delete "${category.label}"? This also removes its profile summary.`}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
