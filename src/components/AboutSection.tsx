import { CheckCircle } from "lucide-react";
import styles from "./AboutSection.module.css";

const highlights = [
  "Manual & Automated Testing",
  "API Testing & Validation",
  "CI/CD Pipelines",
  "Agile & Waterfall Methodologies",
  "Cross-functional Collaboration",
  "Risk Analysis & Reporting",
];

const AboutSection = () => {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.label}>About Me</p>
          <h2 className={styles.title}>Passionate About Software Quality</h2>
          <p className={styles.description}>
            I am a result-oriented Quality Assurance Engineer with experience in both manual and 
            automated testing, specializing in Python, Selenium, and API tools like Postman and Swagger. 
            I have proven expertise in designing robust test automation frameworks, enhancing software quality, 
            and streamlining testing processes for faster and more reliable product delivery.
          </p>
        </div>

        <div className={styles.grid}>
          {highlights.map((item) => (
            <div key={item} className={styles.card}>
              <CheckCircle size={18} className={styles.cardIcon} />
              <span className={styles.cardText}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
