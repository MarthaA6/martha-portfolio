import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import heroPortrait from "@/assets/hero-portrait.jpg";
<<<<<<< HEAD
import "../styles/HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-gradient" />
      <div className="hero-container">
        <div className="hero-grid">
          <div className="hero-content animate-fade-up">
            <p className="hero-tag">
              Quality Assurance Engineer
            </p>
            <h1 className="hero-title">
=======
import styles from "./HeroSection.module.css";

const HeroSection = () => {
  return (
    <section className={styles.section}>
      <div className={styles.gradient} />
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.content}>
            <p className={styles.label}>Quality Assurance Engineer</p>
            <h1 className={styles.title}>
>>>>>>> 31b5398b9d4afe49ead1104431f3866d888b96c4
              Martha<br />
              <span className={styles.titleGradient}>Asoanya</span>
            </h1>
<<<<<<< HEAD
            <p className="hero-description">
              Result-oriented QA Engineer specializing in manual & automated testing,
              ensuring exceptional software quality across fintech and e-commerce platforms.
            </p>
            <div className="hero-buttons">
              <a
                href="#contact"
                className="btn-primary"
              >
                Get in Touch
              </a>
              <a
                href="#experience"
                className="btn-secondary"
              >
                View Work
              </a>
            </div>
            <div className="social-links">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-link">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="social-link">
                <Github size={20} />
              </a>
              <a href="mailto:marthaasoanya6@gmail.com" className="social-link">
=======
            <p className={styles.description}>
              Result-oriented QA Engineer specializing in manual & automated testing,
              ensuring exceptional software quality across fintech and e-commerce platforms.
            </p>
            <div className={styles.buttons}>
              <a href="#contact" className={styles.ctaPrimary}>Get in Touch</a>
              <a href="#experience" className={styles.ctaSecondary}>View Work</a>
            </div>
            <div className={styles.socials}>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className={styles.socialLink}>
                <Linkedin size={20} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className={styles.socialLink}>
                <Github size={20} />
              </a>
              <a href="mailto:marthaasoanya6@gmail.com" className={styles.socialLink}>
>>>>>>> 31b5398b9d4afe49ead1104431f3866d888b96c4
                <Mail size={20} />
              </a>
            </div>
          </div>

<<<<<<< HEAD
          <div className="hero-portrait animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="portrait-wrapper">
              <div className="portrait-image">
=======
          <div className={styles.portraitWrapper}>
            <div className={styles.portraitInner}>
              <div className={styles.portrait}>
>>>>>>> 31b5398b9d4afe49ead1104431f3866d888b96c4
                <img
                  src={heroPortrait}
                  alt="Martha Asoanya"
                  width={512}
                  height={640}
<<<<<<< HEAD
                  className="portrait-img"
                />
              </div>
              <div className="experience-badge">
                5+ Years Experience
              </div>
=======
                  className={styles.portraitImg}
                />
              </div>
              <div className={styles.badge}>5+ Years Experience</div>
>>>>>>> 31b5398b9d4afe49ead1104431f3866d888b96c4
            </div>
          </div>
        </div>

<<<<<<< HEAD
        <div className="scroll-indicator">
=======
        <div className={styles.scrollDown}>
>>>>>>> 31b5398b9d4afe49ead1104431f3866d888b96c4
          <ArrowDown size={20} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;