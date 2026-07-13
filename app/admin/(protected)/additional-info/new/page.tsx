import Link from "next/link";
import { createAdditionalInfoAction } from "../actions";
import { inputClass, labelClass, buttonPrimaryClass, buttonSecondaryClass } from "@/components/admin/ui";

export default function NewAdditionalInfoPage() {
  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Add Additional Info</h1>

      <form action={createAdditionalInfoAction} className="space-y-4">
        <div>
          <label htmlFor="text" className={labelClass}>
            Text
          </label>
          <input id="text" name="text" type="text" required className={inputClass} />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" className={buttonPrimaryClass}>
            Create
          </button>
          <Link href="/admin/additional-info" className={buttonSecondaryClass}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
