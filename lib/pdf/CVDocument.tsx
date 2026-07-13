import { Document, Page, Text, View, StyleSheet, Link } from "@react-pdf/renderer";
import { categoryLabel } from "@/lib/categoryLabel";
import type { SiteData } from "@/lib/db/types";

const styles = StyleSheet.create({
  page: {
    padding: 36,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#1a1a1a",
    lineHeight: 1.35,
  },
  name: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    lineHeight: 1.1,
    marginBottom: 4,
  },
  titleLine: {
    fontSize: 11,
    color: "#333333",
    lineHeight: 1.2,
    marginBottom: 8,
  },
  contactRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    fontSize: 9,
    color: "#333333",
    marginBottom: 12,
    gap: 10,
  },
  contactItem: {},
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: "#cccccc",
    marginBottom: 10,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    marginBottom: 6,
    marginTop: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    color: "#111827",
  },
  paragraph: {
    fontSize: 10,
    marginBottom: 4,
  },
  entry: {
    marginBottom: 9,
  },
  role: {
    fontSize: 10.5,
    fontFamily: "Helvetica-Bold",
    marginBottom: 1,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 3,
  },
  employer: {
    fontSize: 10,
    fontFamily: "Helvetica-Oblique",
    color: "#333333",
    flexGrow: 1,
    flexShrink: 1,
    paddingRight: 8,
  },
  dates: {
    fontSize: 9,
    color: "#555555",
    flexShrink: 0,
    textAlign: "right",
  },
  bullet: {
    flexDirection: "row",
    marginBottom: 1.5,
    paddingLeft: 4,
  },
  bulletDot: {
    width: 8,
    fontSize: 9,
  },
  bulletText: {
    flex: 1,
    fontSize: 9.5,
  },
  otherExperienceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    fontSize: 9.5,
    marginBottom: 3,
  },
  otherExperienceLabel: {
    flexGrow: 1,
    flexShrink: 1,
    paddingRight: 8,
  },
  skillsGrid: {
    flexDirection: "column",
  },
  skillGroupRow: {
    marginBottom: 4,
  },
  skillGroupTitle: {
    fontSize: 9.5,
    fontFamily: "Helvetica-Bold",
  },
  skillItems: {
    fontSize: 9.5,
    color: "#333333",
  },
  certRow: {
    fontSize: 9.5,
    marginBottom: 2,
  },
  eduEntry: {
    marginBottom: 6,
  },
  eduQualification: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
  },
  eduMeta: {
    fontSize: 9,
    color: "#555555",
  },
  infoRow: {
    fontSize: 9.5,
    marginBottom: 2,
  },
});

function Bullet({ text }: { text: string }) {
  return (
    <View style={styles.bullet}>
      <Text style={styles.bulletDot}>{"•"}</Text>
      <Text style={styles.bulletText}>{text}</Text>
    </View>
  );
}

export function CVDocument({ category, data }: { category: string; data: SiteData }) {
  const { personal, categories, profiles, experience, skillGroups, certifications, education, additionalInfo } = data;
  const isFull = category === "full";

  const matched = isFull ? experience : experience.filter((e) => e.category === category);
  const other = isFull ? [] : experience.filter((e) => e.category !== category);

  const relevantCerts = isFull
    ? certifications
    : certifications.filter((c) => c.categories.includes(category));

  const relevantSkillGroups = isFull ? skillGroups : skillGroups.filter((g) => g.category === category);

  const profile = profiles.find((p) => p.category === category);

  return (
    <Document
      title={`${personal.name} — ${categoryLabel(categories, category)} CV`}
      author={personal.name}
    >
      <Page size="A4" style={styles.page}>
        <Text style={styles.name}>{personal.name}</Text>
        <Text style={styles.titleLine}>{profile?.titleLine}</Text>

        <View style={styles.contactRow}>
          <Text style={styles.contactItem}>{personal.location}</Text>
          <Text style={styles.contactItem}>{personal.phone}</Text>
          <Text style={styles.contactItem}>{personal.email}</Text>
          <Link src={`https://${personal.linkedin}`} style={styles.contactItem}>
            <Text>{personal.linkedin}</Text>
          </Link>
        </View>
        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Profile</Text>
        <Text style={styles.paragraph}>{profile?.summary}</Text>

        <Text style={styles.sectionTitle}>Experience</Text>
        {matched.map((entry) => (
          <View key={entry.id} style={styles.entry} wrap={false}>
            <Text style={styles.role}>{entry.role}</Text>
            <View style={styles.metaRow}>
              <Text style={styles.employer}>{entry.employer}</Text>
              <Text style={styles.dates}>{entry.dates}</Text>
            </View>
            {entry.bullets.map((b, i) => (
              <Bullet key={i} text={b} />
            ))}
          </View>
        ))}

        {other.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Other Experience</Text>
            {other.map((entry) => (
              <View key={entry.id} style={styles.otherExperienceRow}>
                <Text style={styles.otherExperienceLabel}>
                  {entry.role} — {entry.employer}
                </Text>
                <Text style={styles.dates}>{entry.dates}</Text>
              </View>
            ))}
          </>
        )}

        {relevantCerts.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Licences &amp; Certifications</Text>
            {relevantCerts.map((c) => (
              <Text key={c.id} style={styles.certRow}>
                {c.name}
                {c.detail ? ` — ${c.detail}` : ""}
              </Text>
            ))}
          </>
        )}

        <Text style={styles.sectionTitle}>Education</Text>
        {education.map((e) => (
          <View key={e.id} style={styles.eduEntry}>
            <Text style={styles.eduQualification}>{e.qualification}</Text>
            <Text style={styles.eduMeta}>
              {[e.institution, e.dates, e.detail].filter(Boolean).join(" · ")}
            </Text>
          </View>
        ))}

        {relevantSkillGroups.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={styles.skillsGrid}>
              {relevantSkillGroups.map((g) => (
                <View key={g.id} style={styles.skillGroupRow}>
                  <Text style={styles.skillGroupTitle}>{g.title}</Text>
                  <Text style={styles.skillItems}>{g.items.join(", ")}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        <Text style={styles.sectionTitle}>Additional Information</Text>
        {additionalInfo.map((info) => (
          <Text key={info.id} style={styles.infoRow}>
            {"•"} {info.text}
          </Text>
        ))}
      </Page>
    </Document>
  );
}
