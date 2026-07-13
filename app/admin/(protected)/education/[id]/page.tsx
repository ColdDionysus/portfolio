import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllEducation } from "@/lib/db/education";
import { updateEducationAction } from "../actions";
import { inputClass, labelClass, buttonPrimaryClass, buttonSecondaryClass } from "@/components/admin/ui";

export default async function EditEducationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const education = await getAllEducation();
  const entry = education.find((e) => e.id === id);
  if (!entry) notFound();

  const updateWithId = updateEducationAction.bind(null, id);

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Edit Education</h1>

      <form action={updateWithId} className="space-y-4">
        <div>
          <label htmlFor="qualification" className={labelClass}>
            Qualification
          </label>
          <input id="qualification" name="qualification" type="text" required defaultValue={entry.qualification} className={inputClass} />
        </div>

        <div>
          <label htmlFor="institution" className={labelClass}>
            Institution <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <input id="institution" name="institution" type="text" defaultValue={entry.institution} className={inputClass} />
        </div>

        <div>
          <label htmlFor="dates" className={labelClass}>
            Dates
          </label>
          <input id="dates" name="dates" type="text" required defaultValue={entry.dates} className={inputClass} />
        </div>

        <div>
          <label htmlFor="detail" className={labelClass}>
            Detail <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <input id="detail" name="detail" type="text" defaultValue={entry.detail} className={inputClass} />
        </div>

        <div>
          <label htmlFor="order" className={labelClass}>
            Display order
          </label>
          <input id="order" name="order" type="number" defaultValue={entry.order} className={inputClass} />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" className={buttonPrimaryClass}>
            Save
          </button>
          <Link href="/admin/education" className={buttonSecondaryClass}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
