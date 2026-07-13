import Link from "next/link";
import { createEducationAction } from "../actions";
import { inputClass, labelClass, buttonPrimaryClass, buttonSecondaryClass } from "@/components/admin/ui";

export default function NewEducationPage() {
  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Add Education</h1>

      <form action={createEducationAction} className="space-y-4">
        <div>
          <label htmlFor="qualification" className={labelClass}>
            Qualification
          </label>
          <input id="qualification" name="qualification" type="text" required className={inputClass} />
        </div>

        <div>
          <label htmlFor="institution" className={labelClass}>
            Institution <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <input id="institution" name="institution" type="text" className={inputClass} />
        </div>

        <div>
          <label htmlFor="dates" className={labelClass}>
            Dates
          </label>
          <input id="dates" name="dates" type="text" required placeholder="Sep 2020 – Sep 2023" className={inputClass} />
        </div>

        <div>
          <label htmlFor="detail" className={labelClass}>
            Detail <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <input id="detail" name="detail" type="text" placeholder="e.g. 74.67% or In progress" className={inputClass} />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" className={buttonPrimaryClass}>
            Create
          </button>
          <Link href="/admin/education" className={buttonSecondaryClass}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
