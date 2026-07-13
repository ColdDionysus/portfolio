import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSkillGroups } from "@/lib/db/skills";
import { getAllCategories } from "@/lib/db/categories";
import { updateSkillGroupAction } from "../actions";
import { inputClass, textareaClass, labelClass, helpTextClass, buttonPrimaryClass, buttonSecondaryClass } from "@/components/admin/ui";

export default async function EditSkillGroupPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [skillGroups, categories] = await Promise.all([getAllSkillGroups(), getAllCategories()]);
  const group = skillGroups.find((g) => g.id === id);
  if (!group) notFound();

  const updateWithId = updateSkillGroupAction.bind(null, id);

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Edit Skill Group</h1>

      <form action={updateWithId} className="space-y-4">
        <div>
          <label htmlFor="title" className={labelClass}>
            Title
          </label>
          <input id="title" name="title" type="text" required defaultValue={group.title} className={inputClass} />
        </div>

        <div>
          <label htmlFor="category" className={labelClass}>
            Category
          </label>
          <select id="category" name="category" required defaultValue={group.category} className={inputClass}>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="items" className={labelClass}>
            Items
          </label>
          <textarea id="items" name="items" rows={6} defaultValue={group.items.join("\n")} className={textareaClass} />
          <p className={helpTextClass}>One item per line.</p>
        </div>

        <div>
          <label htmlFor="order" className={labelClass}>
            Display order
          </label>
          <input id="order" name="order" type="number" defaultValue={group.order} className={inputClass} />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" className={buttonPrimaryClass}>
            Save
          </button>
          <Link href="/admin/skills" className={buttonSecondaryClass}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
