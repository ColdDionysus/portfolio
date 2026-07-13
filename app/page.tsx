import { getSiteData } from "@/lib/db/siteData";
import { SiteDataProvider } from "@/components/SiteDataContext";
import { LensProvider } from "@/components/LensContext";
import { Header } from "@/components/Header";
import { LensTabs } from "@/components/LensTabs";
import { ProfileBlock } from "@/components/ProfileBlock";
import { ExperienceSection } from "@/components/ExperienceSection";
import { PencilDivider } from "@/components/PencilDivider";
import { CertificationsSection } from "@/components/CertificationsSection";
import { EducationSection } from "@/components/EducationSection";
import { SkillsSection } from "@/components/SkillsSection";
import { AdditionalInfoSection } from "@/components/AdditionalInfoSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function Home() {
  const siteData = await getSiteData();

  return (
    <SiteDataProvider data={siteData}>
      <LensProvider defaultLens={siteData.settings.defaultLensCategory}>
        <main className="flex-1">
          <Header />
          <LensTabs />
          <ProfileBlock />

          <PencilDivider />
          <ExperienceSection />

          <PencilDivider />
          <CertificationsSection />

          <PencilDivider />
          <EducationSection />

          <PencilDivider />
          <SkillsSection />

          <PencilDivider />
          <AdditionalInfoSection />

          <PencilDivider />
          <ContactSection />
        </main>
        <Footer />
      </LensProvider>
    </SiteDataProvider>
  );
}
