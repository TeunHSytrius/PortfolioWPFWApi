import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProjects } from "../api/projectsApi";
import { getBlogposts } from "../api/blogpostsApi";
import { useAuth } from "../context/useAuth";
import styles from "./AdminDashboardPage.module.css";

interface DashboardStats {
  projects: number | null;
  blogposts: number | null;
}

function AdminDashboardPage() {
  const { user } = useAuth();

  const [stats, setStats] = useState<DashboardStats>({
    projects: null,
    blogposts: null,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isAdmin = user?.roles.includes("Admin") ?? false;

  useEffect(() => {
    const controller = new AbortController();

    async function loadStatistics() {
      try {
        const [projectsResult, blogpostsResult] = await Promise.allSettled([
          getProjects(controller.signal),
          getBlogposts(controller.signal),
        ]);

        if (controller.signal.aborted) {
          return;
        }

        setStats({
          projects:
            projectsResult.status === "fulfilled"
              ? projectsResult.value.length
              : null,
          blogposts:
            blogpostsResult.status === "fulfilled"
              ? blogpostsResult.value.length
              : null,
        });

        if (
          projectsResult.status === "rejected" ||
          blogpostsResult.status === "rejected"
        ) {
          setError("Niet alle statistieken konden worden opgehaald.");
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("De statistieken konden niet worden geladen.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadStatistics();

    return () => controller.abort();
  }, []);

  return (
    <div className={styles.dashboard}>
      <header className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>TEUN. CONTROL</span>
          <h1>Dashboard</h1>
          <p>Beheer je portfolio, publicaties en account.</p>
        </div>

        <span className={styles.adminLabel}>Beheeromgeving</span>
      </header>

      <section className={styles.welcome}>
        <div>
          <span>OVERZICHT</span>
          <h2>Alles op één plek.</h2>
          <p>
            Hier beheer ik de inhoud van mijn portfolio. De statistieken worden
            rechtstreeks uit de API opgehaald.
          </p>
        </div>
      </section>

      <section className={styles.statistics}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.eyebrow}>INZICHT</span>
            <h2>Statistieken</h2>
          </div>
          <span className={styles.liveLabel}>API-gegevens</span>
        </div>

        {isLoading ? (
          <p className={styles.stateMessage} role="status">
            Statistieken laden...
          </p>
        ) : (
          <div className={styles.statGrid}>
            <article className={styles.statCard}>
              <span className={styles.statLabel}>Totaal projecten</span>
              <strong className={styles.statValue}>
                {stats.projects ?? "—"}
              </strong>
              <span className={styles.statDescription}>
                Projecten in je portfolio
              </span>
            </article>

            <article className={styles.statCard}>
              <span className={styles.statLabel}>Totaal blogposts</span>
              <strong className={styles.statValue}>
                {stats.blogposts ?? "—"}
              </strong>
              <span className={styles.statDescription}>
                Artikelen in je blog
              </span>
            </article>
          </div>
        )}

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
      </section>

      <section className={styles.management}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.eyebrow}>BEHEER</span>
            <h2>Beheeronderdelen</h2>
          </div>
        </div>

        <div className={styles.managementGrid}>
          <article className={styles.managementCard}>
            <span className={styles.cardNumber}>01</span>
            <h3>Projecten</h3>
            <p>
              Voeg projecten toe, werk bestaande projecten bij en beheer wat
              bezoekers kunnen bekijken.
            </p>
            <Link to="/admin/projects">Naar projectenbeheer ↗</Link>
          </article>

          <article className={styles.managementCard}>
            <span className={styles.cardNumber}>02</span>
            <h3>Blogposts</h3>
            <p>
              Schrijf nieuwe artikelen, pas publicaties aan en beheer je blog.
            </p>
            <Link to="/admin/blogposts">Naar blogbeheer ↗</Link>
          </article>

          {isAdmin && (
            <article className={styles.managementCard}>
              <span className={styles.cardNumber}>03</span>
              <h3>Accounts</h3>
              <p>Bekijk gebruikers en beheer hun toegangsrechten en rollen.</p>
              <Link to="/admin/users">Naar accountsbeheer ↗</Link>
            </article>
          )}

          <article className={styles.managementCard}>
            <span className={styles.cardNumber}>04</span>
            <h3>Website</h3>
            <p>
              Ga naar de publieke website om te controleren hoe bezoekers je
              portfolio zien.
            </p>
            <Link to="/">Bekijk website ↗</Link>
          </article>
        </div>
      </section>
    </div>
  );
}

export default AdminDashboardPage;
