import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProjectById } from "../api/projectsApi";
import { ApiError } from "../api/client";
import type { Project } from "../types/Project";
import styles from "./ProjectDetailPage.module.css";

function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const projectId = Number(id);

    async function loadProject() {
      if (!Number.isInteger(projectId) || projectId <= 0) {
        setError("Dit project bestaat niet.");
        setLoading(false);
        return;
      }

      try {
        const data = await getProjectById(projectId, controller.signal);

        setProject(data);
      } catch (error) {
        if (controller.signal.aborted) return;

        if (error instanceof ApiError && error.status === 404) {
          setError("Dit project kon niet worden gevonden.");
        } else {
          setError("Het project kon niet worden geladen.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProject();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <p role="status">Project laden...</p>;
  }

  if (error || !project) {
    return (
      <section className={styles.error}>
        <h1>Project niet beschikbaar</h1>
        <p>{error ?? "Er is iets misgegaan."}</p>
        <Link to="/projects">Terug naar projecten</Link>
      </section>
    );
  }

  return (
    <article className={styles.page}>
      <Link to="/projects" className={styles.backLink}>
        ← Terug naar projecten
      </Link>

      <header className={styles.header}>
        <span>PROJECTDETAIL</span>
        <h1>{project.title}</h1>
        <p>{project.description}</p>

        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </header>

      <div className={styles.details}>
        <section>
          <h2>Over dit project</h2>
          <p>{project.description}</p>
        </section>

        <section>
          <h2>Het doel</h2>
          <p>{project.goal}</p>
        </section>

        <section>
          <h2>Wat heb ik geleerd?</h2>
          <p>{project.learned}</p>
        </section>
      </div>

      <Link to="/projects" className={styles.backLink}>
        ← Bekijk andere projecten
      </Link>
    </article>
  );
}

export default ProjectDetailPage;
