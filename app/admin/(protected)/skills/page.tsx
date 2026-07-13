import Link from "next/link";
import { getAllSkillGroups } from "@/lib/db/skills";
import { getAllCategories } from "@/lib/db/categories";
import { deleteSkillGroupAction } from "./actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { buttonPrimaryClass, buttonSecondaryClass, tableWrapClass, thClass, tdClass } from "@/components/admin/ui";

export default async function SkillsListPage() {
  const [skillGroups, categories] = await Promise.all([getAllSkillGroups(), getAllCategories()]);
  const labelFor = (id: string) => categories.find((c) => c.id === id)?.label ?? id;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Skills</h1>
        <Link href="/admin/skills/new" className={buttonPrimaryClass}>
          Add Skill Group
        </Link>
      </div>

      <div className={tableWrapClass}>
        <table className="w-full">
          <thead className="border-b border-gray-200">
            <tr>
              <th className={thClass}>Title</th>
              <th className={thClass}>Category</th>
              <th className={thClass}>Items</th>
              <th className={thClass}>Order</th>
              <th className={thClass}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {skillGroups.map((group) => (
              <tr key={group.id}>
                <td className={tdClass}>{group.title}</td>
                <td className={tdClass}>{labelFor(group.category)}</td>
                <td className={`${tdClass} max-w-sm`}>{group.items.join(", ")}</td>
                <td className={tdClass}>{group.order}</td>
                <td className={tdClass}>
                  <div className="flex items-center gap-2">
                    <Link href={`/admin/skills/${group.id}`} className={buttonSecondaryClass}>
                      Edit
                    </Link>
                    <DeleteButton action={deleteSkillGroupAction.bind(null, group.id)} />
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
