import Link from "next/link";
import { getAllCertifications } from "@/lib/db/certifications";
import { getAllCategories } from "@/lib/db/categories";
import { deleteCertificationAction } from "./actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { buttonPrimaryClass, buttonSecondaryClass, tableWrapClass, thClass, tdClass } from "@/components/admin/ui";

export default async function CertificationsListPage() {
  const [certifications, categories] = await Promise.all([getAllCertifications(), getAllCategories()]);
  const labelFor = (id: string) => categories.find((c) => c.id === id)?.label ?? id;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Certifications</h1>
        <Link href="/admin/certifications/new" className={buttonPrimaryClass}>
          Add Certification
        </Link>
      </div>

      <div className={tableWrapClass}>
        <table className="w-full">
          <thead className="border-b border-gray-200">
            <tr>
              <th className={thClass}>Name</th>
              <th className={thClass}>Detail</th>
              <th className={thClass}>Categories</th>
              <th className={thClass}>Order</th>
              <th className={thClass}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {certifications.map((cert) => (
              <tr key={cert.id}>
                <td className={tdClass}>{cert.name}</td>
                <td className={tdClass}>{cert.detail || <span className="text-gray-400">—</span>}</td>
                <td className={tdClass}>{cert.categories.map(labelFor).join(", ") || <span className="text-gray-400">None</span>}</td>
                <td className={tdClass}>{cert.order}</td>
                <td className={tdClass}>
                  <div className="flex items-center gap-2">
                    <Link href={`/admin/certifications/${cert.id}`} className={buttonSecondaryClass}>
                      Edit
                    </Link>
                    <DeleteButton action={deleteCertificationAction.bind(null, cert.id)} />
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
