import styles from "./AboutPage.module.css";

function AboutPage() {
  return (
    <div className={styles.page}>
      <section className={styles.intro}>
        <div>
          <span className={styles.eyebrow}>OVER MIJ</span>
          <h1>Wie is Teun?</h1>

          <p>
            Mijn naam is Teun Hanssen en ik studeer Software Engineering aan De
            Haagse Hogeschool.
          </p>

          <p>
            Ik vind het interessant om te ontdekken hoe applicaties werken en
            hoe verschillende technologieën samenkomen in een werkend product.
          </p>

          <p>
            Tijdens mijn opleiding werk ik aan projecten waarbij ik mij
            bezighoud met zowel frontend- als backendontwikkeling.
          </p>
        </div>

        <div className={styles.portrait}>
          <img
            src="/images/mezelf.webp"
            alt="Teun Hanssen"
            className={styles.portraitImage}
          />
        </div>
      </section>

      <section className={styles.section}>
        <h2>Mijn interesses</h2>

        <div className={styles.interestList}>
          <article>
            <h3>Softwareontwikkeling</h3>
            <p>
              Ik werk graag aan applicaties en vind het interessant om te
              begrijpen waarom bepaalde technische oplossingen worden gekozen.
            </p>
          </article>

          <article>
            <h3>Gaming</h3>
            <p>
              In mijn vrije tijd speel ik onder andere Minecraft, Arma 3, FC en
              Planet Zoo.
            </p>
          </article>

          <article>
            <h3>Koken</h3>
            <p>
              Naast softwareontwikkeling vind ik het leuk om in de keuken bezig
              te zijn en nieuwe gerechten uit te proberen.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Waar ik mij mee bezighoud</h2>

        <p>
          Binnen Software Engineering houd ik mij bezig met
          frontendontwikkeling, backendontwikkeling, databases,
          softwarearchitectuur en het testen van applicaties.
        </p>

        <p>
          Ik vind het belangrijk om niet alleen iets werkend te krijgen, maar
          ook te begrijpen hoe het werkt en waarom een bepaalde aanpak geschikt
          is.
        </p>
      </section>
    </div>
  );
}

export default AboutPage;
