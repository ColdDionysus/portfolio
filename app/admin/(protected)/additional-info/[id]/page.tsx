import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllAdditionalInfo } from "@/lib/db/additionalInfo";
import { updateAdditionalInfoAction } from "../actions";
import { inputClass, labelClass, buttonPrimaryClass, buttonSecondaryClass } from "@/components/admin/ui";

export default async function EditAdditionalInfoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const additionalInfo = await getAllAdditionalInfo();
  const entry = additionalInfo.find((i) => i.id === id);
  if (!entry) notFound();

  const updateWithId = updateAdditionalInfoAction.bind(null, id);

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Edit Additional Info</h1>

      <form action={updateWithId} className="space-y-4">
        <div>
          <label htmlFor="text" className={labelClass}>
            Text
          </label>
          <input id="text" name="text" type="text" required defaultValue={entry.text} className={inputClass} />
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
          <Link href="/admin/additional-info" className={buttonSecondaryClass}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
