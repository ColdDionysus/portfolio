import Link from "next/link";
import { getAllEducation } from "@/lib/db/education";
import { deleteEducationAction } from "./actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { buttonPrimaryClass, buttonSecondaryClass, tableWrapClass, thClass, tdClass } from "@/components/admin/ui";

export default async function EducationListPage() {
  const education = await getAllEducation();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Education</h1>
        <Link href="/admin/education/new" className={buttonPrimaryClass}>
          Add Education
        </Link>
      </div>

      <div className={tableWrapClass}>
        <table className="w-full">
          <thead className="border-b border-gray-200">
            <tr>
              <th className={thClass}>Qualification</th>
              <th className={thClass}>Institution</th>
              <th className={thClass}>Dates</th>
              <th className={thClass}>Order</th>
              <th className={thClass}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {education.map((entry) => (
              <tr key={entry.id}>
                <td className={tdClass}>{entry.qualification}</td>
                <td className={tdClass}>{entry.institution || <span className="text-gray-400">—</span>}</td>
                <td className={tdClass}>{entry.dates}</td>
                <td className={tdClass}>{entry.order}</td>
                <td className={tdClass}>
                  <div className="flex items-center gap-2">
                    <Link href={`/admin/education/${entry.id}`} className={buttonSecondaryClass}>
                      Edit
                    </Link>
                    <DeleteButton action={deleteEducationAction.bind(null, entry.id)} />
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
