import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

function NotFoundPage() {
  return (
    <main className={styles.page}>
      <span className={styles.code}>404</span>

      <h1>Deze pagina bestaat niet.</h1>

      <p>
        De pagina die je zoekt is niet gevonden. Misschien is de link verouderd
        of bestaat deze pagina niet.
      </p>

      <Link to="/" className={styles.button}>
        Terug naar de homepage
      </Link>
    </main>
  );
}

export default NotFoundPage;
