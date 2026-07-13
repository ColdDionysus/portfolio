import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllExperience } from "@/lib/db/experience";
import { getAllCategories } from "@/lib/db/categories";
import { updateExperienceAction } from "../actions";
import { inputClass, textareaClass, labelClass, helpTextClass, buttonPrimaryClass, buttonSecondaryClass } from "@/components/admin/ui";

export default async function EditExperiencePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [experience, categories] = await Promise.all([getAllExperience(), getAllCategories()]);
  const entry = experience.find((e) => e.id === id);
  if (!entry) notFound();

  const updateWithId = updateExperienceAction.bind(null, id);

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Edit Experience</h1>

      <form action={updateWithId} className="space-y-4">
        <div>
          <label htmlFor="role" className={labelClass}>
            Role
          </label>
          <input id="role" name="role" type="text" required defaultValue={entry.role} className={inputClass} />
        </div>

        <div>
          <label htmlFor="employer" className={labelClass}>
            Employer
          </label>
          <input id="employer" name="employer" type="text" required defaultValue={entry.employer} className={inputClass} />
        </div>

        <div>
          <label htmlFor="category" className={labelClass}>
            Category
          </label>
          <select id="category" name="category" required defaultValue={entry.category} className={inputClass}>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="dates" className={labelClass}>
            Dates
          </label>
          <input id="dates" name="dates" type="text" required defaultValue={entry.dates} className={inputClass} />
        </div>

        <div>
          <label htmlFor="bullets" className={labelClass}>
            Bullet points
          </label>
          <textarea id="bullets" name="bullets" className={textareaClass} rows={6} defaultValue={entry.bullets.join("\n")} />
          <p className={helpTextClass}>One bullet per line.</p>
        </div>

        <div>
          <label htmlFor="order" className={labelClass}>
            Display order
          </label>
          <input id="order" name="order" type="number" defaultValue={entry.order} className={inputClass} />
        </div>

        <div className="flex items-center gap-2">
          <input
            id="isPlaceholder"
            name="isPlaceholder"
            type="checkbox"
            defaultChecked={entry.isPlaceholder}
            className="h-4 w-4 rounded border-gray-300"
          />
          <label htmlFor="isPlaceholder" className="text-sm text-gray-700">
            Mark as placeholder (shows &quot;details to be added&quot; instead of bullets)
          </label>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" className={buttonPrimaryClass}>
            Save
          </button>
          <Link href="/admin/experience" className={buttonSecondaryClass}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
