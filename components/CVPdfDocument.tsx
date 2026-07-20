import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import { CVData } from "@/types/cv";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#1e293b",
  },
  header: {
    borderBottomWidth: 2,
    borderBottomColor: "#2563eb",
    paddingBottom: 10,
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    color: "#0f172a",
  },
  jobTitle: {
    fontSize: 13,
    color: "#1d4ed8",
    marginTop: 2,
    fontFamily: "Helvetica-Bold",
  },
  contactRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 6,
    gap: 10,
  },
  contactItem: {
    fontSize: 8.5,
    color: "#64748b",
    marginRight: 10,
  },
  section: {
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 10.5,
    fontFamily: "Helvetica-Bold",
    color: "#1d4ed8",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 4,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 1,
  },
  itemTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
  },
  itemSubtitle: {
    fontSize: 9,
    color: "#64748b",
    marginBottom: 2,
  },
  itemDate: {
    fontSize: 8.5,
    color: "#94a3b8",
  },
  description: {
    fontSize: 9,
    color: "#475569",
    lineHeight: 1.4,
    marginBottom: 6,
  },
  skillsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  skillBadge: {
    fontSize: 8.5,
    backgroundColor: "#eff6ff",
    color: "#1d4ed8",
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 10,
    marginRight: 6,
    marginBottom: 6,
  },
  langRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  langItem: {
    fontSize: 9,
    marginRight: 16,
    marginBottom: 4,
  },
});

function formatDate(value: string) {
  if (!value) return "";
  const [year, month] = value.split("-");
  const date = new Date(Number(year), Number(month) - 1);
  return date.toLocaleDateString("fr-FR", { month: "short", year: "numeric" });
}

export default function CVPdfDocument({ data }: { data: CVData }) {
  const { personalInfo, experiences, education, skills, languages } = data;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>
            {personalInfo.fullName || "Votre nom complet"}
          </Text>
          <Text style={styles.jobTitle}>
            {personalInfo.jobTitle || "Titre du poste"}
          </Text>
          <View style={styles.contactRow}>
            {personalInfo.email && (
              <Text style={styles.contactItem}>{personalInfo.email}</Text>
            )}
            {personalInfo.phone && (
              <Text style={styles.contactItem}>{personalInfo.phone}</Text>
            )}
            {personalInfo.address && (
              <Text style={styles.contactItem}>{personalInfo.address}</Text>
            )}
            {personalInfo.linkedin && (
              <Text style={styles.contactItem}>{personalInfo.linkedin}</Text>
            )}
            {personalInfo.website && (
              <Text style={styles.contactItem}>{personalInfo.website}</Text>
            )}
          </View>
        </View>

        {personalInfo.summary ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Profil</Text>
            <Text style={styles.description}>{personalInfo.summary}</Text>
          </View>
        ) : null}

        {experiences.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Expérience professionnelle</Text>
            {experiences.map((exp) => (
              <View key={exp.id} style={{ marginBottom: 8 }}>
                <View style={styles.itemRow}>
                  <Text style={styles.itemTitle}>
                    {exp.position || "Poste"}
                    {exp.company ? ` — ${exp.company}` : ""}
                  </Text>
                  <Text style={styles.itemDate}>
                    {formatDate(exp.startDate)} —{" "}
                    {exp.current ? "Présent" : formatDate(exp.endDate)}
                  </Text>
                </View>
                {exp.location ? (
                  <Text style={styles.itemSubtitle}>{exp.location}</Text>
                ) : null}
                {exp.description ? (
                  <Text style={styles.description}>{exp.description}</Text>
                ) : null}
              </View>
            ))}
          </View>
        )}

        {education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Formation</Text>
            {education.map((edu) => (
              <View key={edu.id} style={{ marginBottom: 6 }}>
                <View style={styles.itemRow}>
                  <Text style={styles.itemTitle}>
                    {edu.degree || "Diplôme"}
                    {edu.field ? `, ${edu.field}` : ""}
                  </Text>
                  <Text style={styles.itemDate}>
                    {formatDate(edu.startDate)} —{" "}
                    {edu.current ? "Présent" : formatDate(edu.endDate)}
                  </Text>
                </View>
                {edu.school ? (
                  <Text style={styles.itemSubtitle}>{edu.school}</Text>
                ) : null}
              </View>
            ))}
          </View>
        )}

        {skills.filter((s) => s.name).length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Compétences</Text>
            <View style={styles.skillsWrap}>
              {skills
                .filter((s) => s.name)
                .map((skill) => (
                  <Text key={skill.id} style={styles.skillBadge}>
                    {skill.name}
                  </Text>
                ))}
            </View>
          </View>
        )}

        {languages.filter((l) => l.name).length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Langues</Text>
            <View style={styles.langRow}>
              {languages
                .filter((l) => l.name)
                .map((lang) => (
                  <Text key={lang.id} style={styles.langItem}>
                    {lang.name} — {lang.level}
                  </Text>
                ))}
            </View>
          </View>
        )}
      </Page>
    </Document>
  );
}
