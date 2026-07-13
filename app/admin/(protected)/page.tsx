import Link from "next/link";
import { getPersonal } from "@/lib/db/personal";
import { getAllCategories } from "@/lib/db/categories";
import { getAllExperience } from "@/lib/db/experience";
import { getAllSkillGroups } from "@/lib/db/skills";
import { getAllCertifications } from "@/lib/db/certifications";
import { getAllEducation } from "@/lib/db/education";
import { getAllAdditionalInfo } from "@/lib/db/additionalInfo";
import { getAdminSettingsView } from "@/lib/db/settings";
import { cardClass } from "@/components/admin/ui";

export default async function AdminDashboardPage() {
  const [personal, categories, experience, skillGroups, certifications, education, additionalInfo, settings] =
    await Promise.all([
      getPersonal(),
      getAllCategories(),
      getAllExperience(),
      getAllSkillGroups(),
      getAllCertifications(),
      getAllEducation(),
      getAllAdditionalInfo(),
      getAdminSettingsView(),
    ]);

  const cards = [
    { href: "/admin/personal", label: "Personal Info", value: personal.name || "Not set" },
    { href: "/admin/categories", label: "Categories / Tabs", value: `${categories.length} categories` },
    { href: "/admin/experience", label: "Experience", value: `${experience.length} entries` },
    { href: "/admin/skills", label: "Skills", value: `${skillGroups.length} groups` },
    { href: "/admin/certifications", label: "Certifications", value: `${certifications.length} entries` },
    { href: "/admin/education", label: "Education", value: `${education.length} entries` },
    { href: "/admin/additional-info", label: "Additional Info", value: `${additionalInfo.length} entries` },
    {
      href: "/admin/settings",
      label: "Settings & Email",
      value: settings.gmailAppPasswordConfigured ? "Gmail configured" : "Gmail not configured",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-1">Dashboard</h1>
      <p className="text-sm text-gray-500 mb-6">Everything here is live on the public site immediately after saving.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className={`${cardClass} block hover:border-gray-400 transition-colors`}>
            <p className="text-sm font-medium text-gray-500">{card.label}</p>
            <p className="mt-1 text-lg font-semibold text-gray-900">{card.value}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
