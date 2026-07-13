import Link from "next/link";
import { getAllCategories } from "@/lib/db/categories";
import { getAllProfiles } from "@/lib/db/profiles";
import { buttonSecondaryClass, tableWrapClass, thClass, tdClass, helpTextClass } from "@/components/admin/ui";

export default async function ProfilesListPage() {
  const [categories, profiles] = await Promise.all([getAllCategories(), getAllProfiles()]);

  const rows = [
    ...categories.map((c) => ({ category: c.id, label: c.label })),
    { category: "full", label: "Full CV" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-1">Profile Summaries</h1>
      <p className={`${helpTextClass} mb-4`}>The title line and summary paragraph shown for each lens, plus the combined &quot;Full CV&quot; version.</p>

      <div className={tableWrapClass}>
        <table className="w-full">
          <thead className="border-b border-gray-200">
            <tr>
              <th className={thClass}>Lens</th>
              <th className={thClass}>Title line</th>
              <th className={thClass}>Summary</th>
              <th className={thClass}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.map((row) => {
              const profile = profiles.find((p) => p.category === row.category);
              return (
                <tr key={row.category}>
                  <td className={tdClass}>{row.label}</td>
                  <td className={tdClass}>{profile?.titleLine || <span className="text-gray-400">Not set</span>}</td>
                  <td className={`${tdClass} max-w-md`}>
                    <p className="line-clamp-2">{profile?.summary || <span className="text-gray-400">Not set</span>}</p>
                  </td>
                  <td className={tdClass}>
                    <Link href={`/admin/profiles/${row.category}`} className={buttonSecondaryClass}>
                      Edit
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
