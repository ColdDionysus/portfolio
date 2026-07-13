import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllCertifications } from "@/lib/db/certifications";
import { getAllCategories } from "@/lib/db/categories";
import { updateCertificationAction } from "../actions";
import { inputClass, labelClass, helpTextClass, buttonPrimaryClass, buttonSecondaryClass } from "@/components/admin/ui";

export default async function EditCertificationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [certifications, categories] = await Promise.all([getAllCertifications(), getAllCategories()]);
  const cert = certifications.find((c) => c.id === id);
  if (!cert) notFound();

  const updateWithId = updateCertificationAction.bind(null, id);

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Edit Certification</h1>

      <form action={updateWithId} className="space-y-4">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input id="name" name="name" type="text" required defaultValue={cert.name} className={inputClass} />
        </div>

        <div>
          <label htmlFor="detail" className={labelClass}>
            Detail <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <input id="detail" name="detail" type="text" defaultValue={cert.detail} className={inputClass} />
        </div>

        <div>
          <label htmlFor="categories" className={labelClass}>
            Relevant categories
          </label>
          <select id="categories" name="categories" multiple defaultValue={cert.categories} className={`${inputClass} h-32`}>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
          <p className={helpTextClass}>Cmd/Ctrl-click to select multiple.</p>
        </div>

        <div>
          <label htmlFor="order" className={labelClass}>
            Display order
          </label>
          <input id="order" name="order" type="number" defaultValue={cert.order} className={inputClass} />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" className={buttonPrimaryClass}>
            Save
          </button>
          <Link href="/admin/certifications" className={buttonSecondaryClass}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
