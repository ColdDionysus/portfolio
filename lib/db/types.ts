// Plain, serializable shapes returned by the DB layer — safe to pass from Server to Client
// Components. Every list-backed collection carries an explicit `order` for display order.

export interface PersonalDoc {
  name: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
}

export interface CategoryDoc {
  id: string;
  label: string;
  shortLabel: string;
  order: number;
}

export interface ProfileDoc {
  category: string; // a CategoryDoc.id, or the literal "full"
  titleLine: string;
  summary: string;
}

export interface ExperienceDoc {
  id: string;
  category: string;
  role: string;
  employer: string;
  dates: string;
  bullets: string[];
  order: number;
  isPlaceholder?: boolean;
}

export interface SkillGroupDoc {
  id: string;
  title: string;
  category: string;
  items: string[];
  order: number;
}

export interface CertificationDoc {
  id: string;
  name: string;
  detail?: string;
  categories: string[];
  order: number;
}

export interface EducationDoc {
  id: string;
  qualification: string;
  institution: string;
  dates: string;
  detail?: string;
  order: number;
}

export interface AdditionalInfoDoc {
  id: string;
  text: string;
  order: number;
}

// Public-safe subset of settings (no secrets) — what the live site/context is allowed to see.
export interface PublicSettings {
  defaultLensCategory: string;
}

// Full settings, admin-only — includes the encrypted Gmail app password.
export interface SettingsDoc extends PublicSettings {
  gmailUser: string;
  gmailAppPasswordEncrypted: string | null;
}

export interface AdminDoc {
  id: string;
  email: string;
  passwordHash: string;
}

// Everything the public site (and the client-side PDF generator) needs for one page load.
export interface SiteData {
  personal: PersonalDoc;
  categories: CategoryDoc[];
  profiles: ProfileDoc[];
  experience: ExperienceDoc[];
  skillGroups: SkillGroupDoc[];
  certifications: CertificationDoc[];
  education: EducationDoc[];
  additionalInfo: AdditionalInfoDoc[];
  settings: PublicSettings;
}
