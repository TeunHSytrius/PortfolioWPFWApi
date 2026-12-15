import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProjects } from "../api/projectsApi";
import { getBlogposts } from "../api/blogpostsApi";
import type { Project } from "../types/Project";
import type { Blogpost } from "../types/Blogpost";
import ProjectCard from "../components/ProjectCard";
import BlogpostCard from "../components/BlogpostCard";
import styles from "./HomePage.module.css";

function HomePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [blogposts, setBlogposts] = useState<Blogpost[]>([]);

  const [projectsLoading, setProjectsLoading] = useState(true);
  const [blogpostsLoading, setBlogpostsLoading] = useState(true);

  const [projectsError, setProjectsError] = useState(false);
  const [blogpostsError, setBlogpostsError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      try {
        const data = await getProjects(controller.signal);
        setProjects(data.slice(0, 3));
      } catch {
        if (!controller.signal.aborted) {
          setProjectsError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setProjectsLoading(false);
        }
      }
    }

    void loadProjects();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadBlogposts() {
      try {
        const data = await getBlogposts(controller.signal);

        const recentBlogposts = [...data]
          .sort(
            (a, b) =>
              new Date(b.publicationDate).getTime() -
              new Date(a.publicationDate).getTime(),
          )
          .slice(0, 2);

        setBlogposts(recentBlogposts);
      } catch {
        if (!controller.signal.aborted) {
          setBlogpostsError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setBlogpostsLoading(false);
        }
      }
    }

    void loadBlogposts();

    return () => controller.abort();
  }, []);

  return (
    <div className={styles.home}>
      <section className={styles.intro}>
        <div className={styles.introText}>
          <span className={styles.eyebrow}>
            SOFTWARE ENGINEERING — PORTFOLIO
          </span>

          <h1>
            Hoi, ik ben <span>Teun.</span>
          </h1>

          <p>
            Ik studeer Software Engineering aan De Haagse Hogeschool. Ik vind
            het leuk om applicaties te bouwen en uit te zoeken hoe dingen
            werken.
          </p>

          <p>
            Op deze website deel ik mijn projecten, wat ik leer en waar ik me
            verder mee bezighoud.
          </p>

          <Link to="/about" className={styles.textLink}>
            Meer over mij ↗
          </Link>
        </div>

        <div className={styles.portrait}>
          <img
            src="/images/mezelf.webp"
            alt="Teun Hanssen"
            className={styles.portraitImage}
          />
        </div>
      </section>

      <section className={styles.current}>
        <div>
          <span className={styles.currentLabel}>Momenteel bezig met</span>

          <h2>Mijn eigen full-stack portfolio.</h2>

          <p>React, TypeScript, ASP.NET Core en SQL Server.</p>
        </div>
      </section>

      <section className={styles.projects}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.sectionEyebrow}>WAT IK MAAK</span>
            <h2>Mijn projecten</h2>
          </div>

          <Link to="/projects" className={styles.textLink}>
            Alle projecten ↗
          </Link>
        </div>

        {projectsLoading && (
          <p className={styles.stateMessage} role="status">
            Projecten laden...
          </p>
        )}

        {projectsError && (
          <p className={styles.error} role="alert">
            De projecten konden niet worden geladen.
          </p>
        )}

        {!projectsLoading && !projectsError && projects.length === 0 && (
          <p className={styles.stateMessage}>
            Er zijn momenteel nog geen projecten beschikbaar.
          </p>
        )}

        {!projectsLoading && !projectsError && projects.length > 0 && (
          <div className={styles.projectList}>
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index + 1}
              />
            ))}
          </div>
        )}
      </section>

      <section className={styles.personal}>
        <div className={styles.interests}>
          <span className={styles.sectionEyebrow}>BUITEN SOFTWARE</span>

          <h2>Naast code</h2>

          <p>
            In mijn vrije tijd game en kook ik graag. Van Minecraft en Arma 3
            tot Planet Zoo en FC.
          </p>
        </div>

        <div className={styles.blog}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionEyebrow}>
                ERVARINGEN & INZICHTEN
              </span>

              <h2>Mijn blog</h2>
            </div>

            <Link to="/blogposts" className={styles.textLink}>
              Alle blogposts ↗
            </Link>
          </div>

          {blogpostsLoading && (
            <p className={styles.stateMessage} role="status">
              Blogposts laden...
            </p>
          )}

          {blogpostsError && (
            <p className={styles.error} role="alert">
              Blogposts konden niet worden geladen.
            </p>
          )}

          {!blogpostsLoading && !blogpostsError && blogposts.length === 0 && (
            <p className={styles.stateMessage}>
              Er zijn nog geen blogposts beschikbaar.
            </p>
          )}

          {!blogpostsLoading && !blogpostsError && blogposts.length > 0 && (
            <div className={styles.blogList}>
              {blogposts.map((blogpost) => (
                <BlogpostCard key={blogpost.id} blogpost={blogpost} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
