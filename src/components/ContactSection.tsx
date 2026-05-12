import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";
import styles from "./ContactSection.module.css";

const ContactSection = () => {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.label}>Get in Touch</p>
          <h2 className={styles.title}>Let's Work Together</h2>
        </div>

        <div className={styles.content}>
          <div className={styles.grid}>
            <a href="mailto:marthaasoanya6@gmail.com" className={styles.contactCard}>
              <div className={styles.contactIcon}>
                <Mail size={18} className={styles.icon} />
              </div>
              <div>
                <p className={styles.contactLabel}>Email</p>
                <p className={styles.contactValue}>marthaasoanya6@gmail.com</p>
              </div>
            </a>

            <a href="tel:+2349014733091" className={styles.contactCard}>
              <div className={styles.contactIcon}>
                <Phone size={18} className={styles.icon} />
              </div>
              <div>
                <p className={styles.contactLabel}>Phone</p>
                <p className={styles.contactValue}>+234 901 473 3091</p>
              </div>
            </a>

            <div className={styles.contactCard}>
              <div className={styles.contactIcon}>
                <MapPin size={18} className={styles.icon} />
              </div>
              <div>
                <p className={styles.contactLabel}>Location</p>
                <p className={styles.contactValue}>Lagos, Nigeria</p>
              </div>
            </div>

            <div className={styles.socialCard}>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className={styles.socialLink}>
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className={styles.socialLink}>
                <Github size={18} />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Martha Asoanya. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
