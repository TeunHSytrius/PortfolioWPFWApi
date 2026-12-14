import { useEffect, useState } from "react";
import { getProjects } from "../api/projectsApi";
import { ApiError } from "../api/client";
import type { Project } from "../types/Project";
import ProjectCard from "../components/ProjectCard";
import styles from "./ProjectsPage.module.css";

function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      try {
        const data = await getProjects(controller.signal);
        setProjects(data);
      } catch (error) {
        if (controller.signal.aborted) return;

        if (error instanceof ApiError) {
          setError("De projecten konden niet worden geladen.");
        } else {
          setError("De API is momenteel niet bereikbaar.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadProjects();

    return () => controller.abort();
  }, []);

  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <span>MIJN WERK</span>
        <h1>Projecten</h1>
        <p>
          Een overzicht van projecten waaraan ik heb gewerkt tijdens mijn
          opleiding en daarbuiten.
        </p>
      </div>

      {loading && <p role="status">Projecten laden...</p>}

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      {!loading && !error && projects.length === 0 && (
        <p>Er zijn momenteel geen projecten beschikbaar.</p>
      )}

      {!loading && !error && projects.length > 0 && (
        <div className={styles.list}>
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index + 1} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProjectsPage;
