import { getPersonal } from "./personal";
import { getAllCategories } from "./categories";
import { getAllProfiles } from "./profiles";
import { getAllExperience } from "./experience";
import { getAllSkillGroups } from "./skills";
import { getAllCertifications } from "./certifications";
import { getAllEducation } from "./education";
import { getAllAdditionalInfo } from "./additionalInfo";
import { getPublicSettings } from "./settings";
import type { SiteData } from "./types";

export async function getSiteData(): Promise<SiteData> {
  const [personal, categories, profiles, experience, skillGroups, certifications, education, additionalInfo, settings] =
    await Promise.all([
      getPersonal(),
      getAllCategories(),
      getAllProfiles(),
      getAllExperience(),
      getAllSkillGroups(),
      getAllCertifications(),
      getAllEducation(),
      getAllAdditionalInfo(),
      getPublicSettings(),
    ]);

  return { personal, categories, profiles, experience, skillGroups, certifications, education, additionalInfo, settings };
}
