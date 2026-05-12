import { Award } from "lucide-react";
import styles from "./CertificationsSection.module.css";

const certifications = [
  "Certification in Software Testing",
  "Certification in API Testing Using Postman",
  "Certification in UI Automation Testing Web Driver with Python",
  "Introduction to Cybersecurity",
  "Cyber Threat Management",
];

const education = [
  { degree: "B.Sc. Computer Science", school: "Southwestern University", year: "2025" },
  { degree: "HND. Computer Science", school: "Yaba College of Technology", year: "2024" },
  { degree: "OND. Computer Science", school: "Yaba College of Technology", year: "2020" },
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.label}>Credentials</p>
          <h2 className={styles.title}>Education & Certifications</h2>
        </div>

        <div className={styles.grid}>
          <div>
            <h3 className={styles.sectionTitle}>
              <Award size={20} className={styles.sectionIcon} /> Certifications
            </h3>
            <div className={styles.certList}>
              {certifications.map((cert) => (
                <div key={cert} className={styles.certCard}>
                  <div className={styles.certDot} />
                  <span className={styles.certText}>{cert}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className={styles.sectionTitle}>🎓 Education</h3>
            <div className={styles.eduList}>
              {education.map((edu) => (
                <div key={edu.degree} className={styles.eduCard}>
                  <h4 className={styles.eduDegree}>{edu.degree}</h4>
                  <p className={styles.eduSchool}>{edu.school}</p>
                  <span className={styles.eduYear}>{edu.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
