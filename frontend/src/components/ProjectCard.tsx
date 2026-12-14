import { Link } from "react-router-dom";
import type { Project } from "../types/Project";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <span className={styles.id}>{String(index).padStart(2, "0")}</span>

      <div className={styles.content}>
        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <Link to={`/projects/${project.id}`}>Bekijk project ↗</Link>
      </div>
    </article>
  );
}

export default ProjectCard;
