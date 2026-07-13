import { getPersonal } from "@/lib/db/personal";
import { updatePersonalAction } from "./actions";
import { inputClass, labelClass, buttonPrimaryClass, successTextClass } from "@/components/admin/ui";

export default async function PersonalPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [personal, { saved }] = await Promise.all([getPersonal(), searchParams]);

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Personal Info</h1>

      <form action={updatePersonalAction} className="space-y-4">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input id="name" name="name" type="text" required defaultValue={personal.name} className={inputClass} />
        </div>

        <div>
          <label htmlFor="location" className={labelClass}>
            Location
          </label>
          <input id="location" name="location" type="text" defaultValue={personal.location} className={inputClass} />
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone
          </label>
          <input id="phone" name="phone" type="text" defaultValue={personal.phone} className={inputClass} />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input id="email" name="email" type="email" defaultValue={personal.email} className={inputClass} />
        </div>

        <div>
          <label htmlFor="linkedin" className={labelClass}>
            LinkedIn (without https://)
          </label>
          <input id="linkedin" name="linkedin" type="text" defaultValue={personal.linkedin} className={inputClass} />
        </div>

        {saved && <p className={successTextClass}>Saved.</p>}

        <button type="submit" className={buttonPrimaryClass}>
          Save
        </button>
      </form>
    </div>
  );
}
