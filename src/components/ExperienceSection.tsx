import { Briefcase } from "lucide-react";
import styles from "./ExperienceSection.module.css";

const experiences = [
  {
    role: "Quality Assurance Tester",
    company: "Accion Microfinance Bank",
    location: "Lagos",
    period: "2025 - Present",
    highlights: [
      "Led end-to-end QA across Policy Management System, Gig Mobility Platform, and more",
      "Designed test plans from CRs and BRDs ensuring alignment with business goals",
      "Performed manual and automated testing for functional, regression, and integration workflows",
      "Conducted API testing using Postman and Swagger",
      "Championed SIT, QAT, UAT, Pilot, and Go-Live phases",
    ],
  },
  {
    role: "Quality Assurance Engineer",
    company: "United Bank for Africa",
    location: "Lagos",
    period: "2023 - 2025",
    highlights: [
      "Manual and regression testing for UBA Vericash, Incident Management Portal, and more",
      "Produced comprehensive SIT reports with defect trends and risk analysis",
      "Managed defect tracking using JIRA, validated APIs with Postman and Swagger",
      "Participated in sprint sessions and UAT, improving cross-team alignment",
    ],
  },
  {
    role: "Software Test Analyst",
    company: "OjaaLagos",
    location: "Lagos",
    period: "2021 - 2023",
    highlights: [
      "Defined testing scopes and designed test cases for e-commerce platform",
      "Managed complete testing lifecycle from design to execution and retesting",
      "Reduced defect leakage through consistent regression testing",
    ],
  },
  {
    role: "Software Tester",
    company: "Ticoniq",
    location: "Lagos",
    period: "2020",
    highlights: [
      "Documented and executed test cases for web and mobile applications",
      "Conducted API testing and documented results for reporting",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.label}>Career</p>
          <h2 className={styles.title}>Work Experience</h2>
        </div>

        <div className={styles.timeline}>
          <div className={styles.timelineLine} />

          {experiences.map((exp, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.dot}>
                <Briefcase size={10} className={styles.dotIcon} />
              </div>

              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <div>
                    <h3 className={styles.role}>{exp.role}</h3>
                    <p className={styles.company}>{exp.company} · {exp.location}</p>
                  </div>
                  <span className={styles.period}>{exp.period}</span>
                </div>
                <ul className={styles.highlights}>
                  {exp.highlights.map((h, j) => (
                    <li key={j} className={styles.highlight}>
                      <span className={styles.bullet}>•</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
