import { useEffect, useState } from "react";
import { getBlogposts } from "../api/blogpostsApi";
import { ApiError } from "../api/client";
import type { Blogpost } from "../types/Blogpost";
import BlogpostCard from "../components/BlogpostCard";
import styles from "./BlogPage.module.css";

function BlogPage() {
  const [blogposts, setBlogposts] = useState<Blogpost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadBlogposts() {
      try {
        const data = await getBlogposts(controller.signal);
        setBlogposts(data);
      } catch (error) {
        if (controller.signal.aborted) return;

        if (error instanceof ApiError) {
          setError("De blogposts konden niet worden geladen.");
        } else {
          setError("De API is momenteel niet bereikbaar.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadBlogposts();

    return () => controller.abort();
  }, []);

  return (
    <section className={styles.page}>
      <header className={styles.heading}>
        <span>MIJN NOTITIES</span>
        <h1>Blog</h1>
        <p>
          Ervaringen, inzichten en dingen die ik leer tijdens mijn opleiding en
          bij het ontwikkelen van software.
        </p>
      </header>

      <section aria-label="Blogposts">
        {loading && <p role="status">Blogposts laden...</p>}

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        {!loading && !error && blogposts.length === 0 && (
          <p>Er zijn momenteel nog geen blogposts beschikbaar.</p>
        )}

        {!loading && !error && blogposts.length > 0 && (
          <div className={styles.list}>
            {blogposts.map((blogpost) => (
              <BlogpostCard key={blogpost.id} blogpost={blogpost} />
            ))}
          </div>
        )}
      </section>
    </section>
  );
}

export default BlogPage;
