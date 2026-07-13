import Link from "next/link";
import { getAllCategories } from "@/lib/db/categories";
import { createSkillGroupAction } from "../actions";
import { inputClass, textareaClass, labelClass, helpTextClass, buttonPrimaryClass, buttonSecondaryClass } from "@/components/admin/ui";

export default async function NewSkillGroupPage() {
  const categories = await getAllCategories();

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Add Skill Group</h1>

      <form action={createSkillGroupAction} className="space-y-4">
        <div>
          <label htmlFor="title" className={labelClass}>
            Title
          </label>
          <input id="title" name="title" type="text" required placeholder="e.g. Cyber Security" className={inputClass} />
        </div>

        <div>
          <label htmlFor="category" className={labelClass}>
            Category
          </label>
          <select id="category" name="category" required className={inputClass}>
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
          <textarea id="items" name="items" rows={6} className={textareaClass} />
          <p className={helpTextClass}>One item per line.</p>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" className={buttonPrimaryClass}>
            Create
          </button>
          <Link href="/admin/skills" className={buttonSecondaryClass}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
