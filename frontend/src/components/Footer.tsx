import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <span>© {new Date().getFullYear()} Teun Hanssen</span>

        <div className={styles.links}>
          <a
            href="https://github.com/TeunHSytrius"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a href="mailto:contact@example.com">Contact</a>
        </div>

        <span>Gemaakt door Teun | Versie 2.0</span>
      </div>
    </footer>
  );
}

export default Footer;
