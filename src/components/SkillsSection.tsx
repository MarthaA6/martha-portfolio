import { Wrench, Code2, TestTubes } from "lucide-react";
import styles from "./SkillsSection.module.css";

const skillCategories = [
  {
    icon: TestTubes,
    title: "Testing Expertise",
    skills: [
      "Manual Testing", "Automation Testing", "API Testing & Validation",
      "Regression & Retesting", "Functional & Non-functional Testing", "Exploratory Testing",
    ],
  },
  {
    icon: Code2,
    title: "Tools & Technology",
    skills: [
      "Selenium with Python", "Postman", "Swagger", "JIRA",
      "Cypress", "Jenkins", "GitHub", "ClickUp",
    ],
  },
  {
    icon: Wrench,
    title: "Methodologies",
    skills: [
      "STLC & SDLC", "Agile & Waterfall", "Risk Analysis",
      "Defect Management", "CI/CD Pipelines", "Stakeholder Communication",
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.label}>Expertise</p>
          <h2 className={styles.title}>Skills & Tools</h2>
        </div>

        <div className={styles.grid}>
          {skillCategories.map((cat) => (
            <div key={cat.title} className={styles.card}>
              <div className={styles.iconWrapper}>
                <cat.icon size={22} className={styles.icon} />
              </div>
              <h3 className={styles.cardTitle}>{cat.title}</h3>
              <div className={styles.tags}>
                {cat.skills.map((skill) => (
                  <span key={skill} className={styles.tag}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
