// Idempotent migration: creates the one admin account (from env vars, only if none exists yet)
// and seeds every content collection with the site's current content (only collections that are
// still empty — re-running this after admin edits will never clobber them).
//
// Usage: npm run seed   (reads .env.local)

try {
  process.loadEnvFile?.(".env.local");
} catch {
  // .env.local not found — fine if the environment already has these vars set another way.
}

import { isAdminSeeded, seedAdmin } from "../lib/db/admins";
import { isPersonalSeeded, seedPersonal } from "../lib/db/personal";
import { isCategoriesSeeded, seedCategories } from "../lib/db/categories";
import { isProfilesSeeded, seedProfiles } from "../lib/db/profiles";
import { isExperienceSeeded, seedExperience } from "../lib/db/experience";
import { isSkillGroupsSeeded, seedSkillGroups } from "../lib/db/skills";
import { isCertificationsSeeded, seedCertifications } from "../lib/db/certifications";
import { isEducationSeeded, seedEducation } from "../lib/db/education";
import { isAdditionalInfoSeeded, seedAdditionalInfo } from "../lib/db/additionalInfo";
import { isSettingsSeeded, seedSettings } from "../lib/db/settings";
import type {
  CategoryDoc,
  ProfileDoc,
  ExperienceDoc,
  SkillGroupDoc,
  CertificationDoc,
  EducationDoc,
} from "../lib/db/types";

// --- Migration payload: exactly what previously lived in lib/data.ts ---

const PERSONAL = {
  name: "Pukar Gautam",
  location: "London, UK",
  phone: "+44 7XXX XXX XXX", // TODO: replace with real phone number
  email: "gautampukar01@gmail.com",
  linkedin: "linkedin.com/in/pukar-gautam", // TODO: replace with real LinkedIn profile URL
};

const CATEGORIES: CategoryDoc[] = [
  { id: "it", label: "IT & Networking", shortLabel: "IT", order: 0 },
  { id: "security", label: "Security & Door Supervision", shortLabel: "Security", order: 1 },
  { id: "warehouse", label: "Warehouse & Logistics", shortLabel: "Warehouse", order: 2 },
  { id: "customer", label: "Customer Service", shortLabel: "Customer Service", order: 3 },
];

const PROFILES: ProfileDoc[] = [
  {
    category: "it",
    titleLine: "System & Network Administrator | IT Support | 1st & 2nd Line",
    summary:
      "IT professional with hands-on experience in system and network administration, IT support, and infrastructure management, underpinned by a BSc (Hons) in Computer Networks & IT Security and an MSc in Computer Science (in progress). Skilled in Cisco and Juniper networking, Windows/Linux server administration, Active Directory, firewall management, and network security fundamentals, with a track record of resolving 45+ incidents monthly at 99.6% uptime for 180+ users. Also holds an SIA Door Supervisor licence, bringing an additional layer of risk-awareness and composure under pressure. Reliable, detail-oriented, and comfortable working independently or as part of a technical team.",
  },
  {
    category: "security",
    titleLine: "SIA Licensed Door Supervisor | Security Guard | Security Operative",
    summary:
      "SIA licensed Door Supervisor based in London with a Level 2 Door Supervisor qualification, Level 3 Handcuffing certification, Emergency First Aid at Work, and Counter Terrorism (ACT) training. Experienced in crowd management, access control, ID verification, conflict de-escalation, and incident reporting across event and venue security deployments. Brings a solid IT background — including system/network administration and a BSc in Computer Networks & IT Security — adding a technical edge to physical security work, particularly around CCTV systems and access control technology. Reliable, calm under pressure, and comfortable working shifts in fast-paced, customer-facing environments.",
  },
  {
    category: "warehouse",
    titleLine: "Warehouse Operative | Logistics & Distribution",
    summary:
      "Warehouse Operative with hands-on experience in parcel sortation, loading, unloading, and handheld scanner operations in a fast-paced logistics environment, capable of manually handling loads up to 25kg while consistently meeting throughput targets. Reliable and physically capable, with a strong track record of punctuality and teamwork. Brings additional versatility from an IT and security background, reflecting adaptability across different working environments and a strong sense of responsibility and attention to detail.",
  },
  {
    category: "customer",
    titleLine: "Customer Service Professional | [TODO: fill in]",
    summary:
      "Customer-focused professional with experience in [role/employer — TODO: fill in], skilled in [communication/problem-solving/etc. — TODO: fill in]. Brings a calm, reliable approach shaped by security and technical work, comfortable engaging with the public in fast-paced, customer-facing settings.",
  },
  {
    category: "full",
    titleLine: "SIA Door Supervisor | IT & Networking Professional | Warehouse Operative",
    summary:
      "Versatile professional combining an SIA Door Supervisor licence with a strong IT and networking background, underpinned by a BSc (Hons) in Computer Networks & IT Security and an ongoing MSc in Computer Science. Experience spans event security and door supervision, warehouse and logistics operations, and system/network administration — bringing a reliable, adaptable, and detail-oriented approach across security, technical, and operational roles. Comfortable working flexible shifts in fast-paced, customer-facing, or infrastructure-focused environments alike.",
  },
];

const EXPERIENCE: Omit<ExperienceDoc, "id" | "order">[] = [
  {
    category: "security",
    role: "Door Supervisor",
    employer: "Wise K9 Security Services (deployed under ShowSec)",
    dates: "Jul 2026 – Present",
    bullets: [
      "Manage crowd control and access control at events and venues, ensuring safe, orderly entry and exit for the public",
      "Verify ID and enforce venue admission policies, including Challenge 25, in a calm and professional manner",
      "Conduct regular patrols and monitor CCTV systems to identify and respond to potential incidents",
      "Defuse conflict situations using de-escalation techniques, minimising risk to the public and staff",
      "Complete accurate incident reports and liaise with police and emergency services when required",
    ],
  },
  {
    category: "warehouse",
    role: "Warehouse Operative",
    employer: "DPD UK (Personal Link Group)",
    dates: "Nov 2025 – Jun 2026",
    bullets: [
      "Operated handheld scanners to sort and track parcels through a high-volume distribution centre",
      "Loaded and unloaded delivery vehicles within tight shift windows, hitting throughput targets consistently",
      "Manually handled loads of up to 25kg in line with safe lifting practices",
      "Worked flexibly across shift patterns as part of a coordinated warehouse team",
    ],
  },
  {
    category: "it",
    role: "System & Network Administrator",
    employer: "App Technologies Pvt. Ltd.",
    dates: "Oct 2023 – Jul 2025",
    bullets: [
      "Administered and maintained Cisco and Juniper network infrastructure supporting daily business operations",
      "Resolved 45+ IT incidents per month across hardware, software, and network issues, sustaining 99.6% uptime",
      "Managed Active Directory, user accounts, and access permissions for 180+ users",
      "Maintained firewall configurations and applied network security best practices to protect infrastructure",
      "Administered Windows and Linux servers, including patching, backups, and routine maintenance",
    ],
  },
  {
    category: "it",
    role: "IT Support Assistant",
    employer: "Dish Media Network",
    dates: "Jul 2022 – Oct 2022",
    bullets: [
      "Installed and configured LAN and Wi-Fi networks across office locations",
      "Deployed CCTV and biometric access systems as part of site security upgrades",
      "Handled 25–30 IT support tickets per week, troubleshooting hardware, software, and connectivity issues",
    ],
  },
  {
    category: "customer",
    role: "[Job Title — TODO: fill in]",
    employer: "[Employer — TODO: fill in]",
    dates: "[Dates — TODO: fill in]",
    bullets: ["[Add responsibilities and achievements here — TODO: do not invent details]"],
    isPlaceholder: true,
  },
];

const SKILL_GROUPS: Omit<SkillGroupDoc, "id" | "order">[] = [
  {
    title: "Networking & Infrastructure",
    category: "it",
    items: ["Cisco IOS", "Juniper Junos", "LAN/WAN", "TCP/IP", "VLANs & Subnetting", "Wi-Fi Deployment", "Network Troubleshooting"],
  },
  {
    title: "Cyber Security",
    category: "it",
    items: ["Firewall Management", "Network Security Fundamentals", "Access Control", "Incident Response", "Risk Awareness"],
  },
  {
    title: "Servers & Systems",
    category: "it",
    items: ["Windows Server", "Linux Administration", "Active Directory", "System Maintenance", "Backups & Patching"],
  },
  {
    title: "Programming & Web Development",
    category: "it",
    items: ["Python", "JavaScript", "HTML/CSS", "SQL", "Git"],
  },
  {
    title: "Security Operations",
    category: "security",
    items: ["Crowd Management", "Access Control & ID Verification", "Conflict De-escalation", "CCTV Monitoring", "Incident Reporting", "Patrolling"],
  },
  {
    title: "Warehouse & Logistics",
    category: "warehouse",
    items: ["Handheld Scanner Operation", "Parcel Sortation", "Manual Handling (up to 25kg)", "Loading & Unloading", "Shift Flexibility"],
  },
];

const CERTIFICATIONS: Omit<CertificationDoc, "id" | "order">[] = [
  { name: "SIA Door Supervisor Licence", detail: "Valid to June 2029", categories: ["security"] },
  { name: "Level 2 Door Supervisor", categories: ["security"] },
  { name: "Level 3 Handcuffing", categories: ["security"] },
  { name: "Emergency First Aid at Work (EFAW)", categories: ["security"] },
  { name: "Counter Terrorism (ACT) Security/Awareness e-Learning", categories: ["security"] },
  { name: "Cisco Introduction to Cybersecurity", categories: ["it"] },
  { name: "AWS Academy Cloud Foundations", categories: ["it"] },
  { name: "AWS Academy Data Center Technician", categories: ["it"] },
];

const EDUCATION: Omit<EducationDoc, "id" | "order">[] = [
  {
    qualification: "MSc Computer Science",
    institution: "University of Greenwich",
    dates: "Sep 2025 – Sep 2026",
    detail: "In progress",
  },
  {
    qualification: "BSc (Hons) Computer Networks & IT Security",
    institution: "London Metropolitan University",
    dates: "Sep 2020 – Sep 2023",
    detail: "74.67%",
  },
  {
    qualification: "Intermediate / Higher Secondary Education",
    institution: "",
    dates: "2017 – 2019",
  },
];

const ADDITIONAL_INFO: string[] = [
  "Full right to work in the UK",
  "Valid photo ID available",
  "No criminal convictions, CCJs, or bankruptcy",
  "Driving theory test passed; holds an international driving licence",
  "Available for flexible shift work, including evenings and weekends",
];

async function main() {
  console.log("Seeding database...\n");

  if (await isAdminSeeded()) {
    console.log("- admins: already exists, skipped");
  } else {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;
    if (!email || !password) {
      throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env.local before running the seed script.");
    }
    await seedAdmin(email, password);
    console.log(`- admins: created ${email}`);
  }

  if (await isPersonalSeeded()) {
    console.log("- personal: already seeded, skipped");
  } else {
    await seedPersonal(PERSONAL);
    console.log("- personal: seeded");
  }

  if (await isCategoriesSeeded()) {
    console.log("- categories: already seeded, skipped");
  } else {
    await seedCategories(CATEGORIES);
    console.log(`- categories: seeded ${CATEGORIES.length}`);
  }

  if (await isProfilesSeeded()) {
    console.log("- profiles: already seeded, skipped");
  } else {
    await seedProfiles(PROFILES);
    console.log(`- profiles: seeded ${PROFILES.length}`);
  }

  if (await isExperienceSeeded()) {
    console.log("- experience: already seeded, skipped");
  } else {
    await seedExperience(EXPERIENCE);
    console.log(`- experience: seeded ${EXPERIENCE.length}`);
  }

  if (await isSkillGroupsSeeded()) {
    console.log("- skillGroups: already seeded, skipped");
  } else {
    await seedSkillGroups(SKILL_GROUPS);
    console.log(`- skillGroups: seeded ${SKILL_GROUPS.length}`);
  }

  if (await isCertificationsSeeded()) {
    console.log("- certifications: already seeded, skipped");
  } else {
    await seedCertifications(CERTIFICATIONS);
    console.log(`- certifications: seeded ${CERTIFICATIONS.length}`);
  }

  if (await isEducationSeeded()) {
    console.log("- education: already seeded, skipped");
  } else {
    await seedEducation(EDUCATION);
    console.log(`- education: seeded ${EDUCATION.length}`);
  }

  if (await isAdditionalInfoSeeded()) {
    console.log("- additionalInfo: already seeded, skipped");
  } else {
    await seedAdditionalInfo(ADDITIONAL_INFO);
    console.log(`- additionalInfo: seeded ${ADDITIONAL_INFO.length}`);
  }

  if (await isSettingsSeeded()) {
    console.log("- settings: already seeded, skipped");
  } else {
    await seedSettings({
      defaultLensCategory: "it",
      gmailUser: process.env.GMAIL_USER,
      gmailAppPassword: process.env.GMAIL_APP_PASSWORD,
    });
    console.log("- settings: seeded");
  }

  console.log("\nDone.");
  process.exit(0);
}

main().catch((err) => {
  console.error("\nSeed failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});
