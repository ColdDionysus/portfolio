import Link from "next/link";
import { getAllExperience } from "@/lib/db/experience";
import { getAllCategories } from "@/lib/db/categories";
import { deleteExperienceAction } from "./actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { buttonPrimaryClass, buttonSecondaryClass, tableWrapClass, thClass, tdClass } from "@/components/admin/ui";

export default async function ExperienceListPage() {
  const [experience, categories] = await Promise.all([getAllExperience(), getAllCategories()]);
  const labelFor = (id: string) => categories.find((c) => c.id === id)?.label ?? id;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Experience</h1>
          <p className="text-sm text-gray-500">Shown fully expanded for its matching lens; condensed under &quot;Also on the CV&quot; otherwise.</p>
        </div>
        <Link href="/admin/experience/new" className={buttonPrimaryClass}>
          Add Experience
        </Link>
      </div>

      <div className={tableWrapClass}>
        <table className="w-full">
          <thead className="border-b border-gray-200">
            <tr>
              <th className={thClass}>Role</th>
              <th className={thClass}>Employer</th>
              <th className={thClass}>Category</th>
              <th className={thClass}>Dates</th>
              <th className={thClass}>Order</th>
              <th className={thClass}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {experience.map((entry) => (
              <tr key={entry.id}>
                <td className={tdClass}>{entry.role}</td>
                <td className={tdClass}>{entry.employer}</td>
                <td className={tdClass}>{labelFor(entry.category)}</td>
                <td className={tdClass}>{entry.dates}</td>
                <td className={tdClass}>{entry.order}</td>
                <td className={tdClass}>
                  <div className="flex items-center gap-2">
                    <Link href={`/admin/experience/${entry.id}`} className={buttonSecondaryClass}>
                      Edit
                    </Link>
                    <DeleteButton action={deleteExperienceAction.bind(null, entry.id)} />
                  </div>
                </td>
              </tr>
            ))}
            {experience.length === 0 && (
              <tr>
                <td className={tdClass} colSpan={6}>
                  No experience entries yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
