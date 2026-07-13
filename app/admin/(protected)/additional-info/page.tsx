import Link from "next/link";
import { getAllAdditionalInfo } from "@/lib/db/additionalInfo";
import { deleteAdditionalInfoAction } from "./actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { buttonPrimaryClass, buttonSecondaryClass, tableWrapClass, thClass, tdClass } from "@/components/admin/ui";

export default async function AdditionalInfoListPage() {
  const additionalInfo = await getAllAdditionalInfo();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Additional Info</h1>
        <Link href="/admin/additional-info/new" className={buttonPrimaryClass}>
          Add Item
        </Link>
      </div>

      <div className={tableWrapClass}>
        <table className="w-full">
          <thead className="border-b border-gray-200">
            <tr>
              <th className={thClass}>Text</th>
              <th className={thClass}>Order</th>
              <th className={thClass}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {additionalInfo.map((info) => (
              <tr key={info.id}>
                <td className={tdClass}>{info.text}</td>
                <td className={tdClass}>{info.order}</td>
                <td className={tdClass}>
                  <div className="flex items-center gap-2">
                    <Link href={`/admin/additional-info/${info.id}`} className={buttonSecondaryClass}>
                      Edit
                    </Link>
                    <DeleteButton action={deleteAdditionalInfoAction.bind(null, info.id)} />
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
