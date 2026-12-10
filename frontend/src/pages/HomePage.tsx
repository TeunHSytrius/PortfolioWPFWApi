import styles from "./HomePage.module.css";

function HomePage() {
  return (
    <section className={styles.hero}>
      <div className={styles.intro}>
        <span className={styles.eyebrow}>SOFTWARE ENGINEERING — PORTFOLIO</span>

        <h1>
          Van idee naar <span>software.</span>
        </h1>

        <p>
          Student Software Engineering aan De Haagse Hogeschool. Op mijn
          portfolio deel ik mijn projecten, ervaringen en ontwikkeling als
          software engineer.
        </p>
      </div>

      <div className={styles.portrait}>
        <span>TH</span>
      </div>
    </section>
  );
}

export default HomePage;
