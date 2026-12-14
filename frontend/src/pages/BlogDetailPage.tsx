import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getBlogpostById } from "../api/blogpostsApi";
import { ApiError } from "../api/client";
import type { Blogpost } from "../types/Blogpost";
import styles from "./BlogDetailPage.module.css";

function BlogDetailPage() {
  const { id } = useParams<{ id: string }>();

  const [blogpost, setBlogpost] = useState<Blogpost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const blogpostId = Number(id);

    async function loadBlogpost() {
      if (!Number.isInteger(blogpostId) || blogpostId <= 0) {
        setError("Deze blogpost bestaat niet.");
        setLoading(false);
        return;
      }

      try {
        const data = await getBlogpostById(blogpostId, controller.signal);

        setBlogpost(data);
      } catch (error) {
        if (controller.signal.aborted) return;

        if (error instanceof ApiError && error.status === 404) {
          setError("Deze blogpost kon niet worden gevonden.");
        } else {
          setError("De blogpost kon niet worden geladen.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadBlogpost();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <p role="status">Blogpost laden...</p>;
  }

  if (error || !blogpost) {
    return (
      <section className={styles.error}>
        <h1>Blogpost niet beschikbaar</h1>
        <p>{error ?? "Er is iets misgegaan."}</p>
        <Link to="/blogposts">Terug naar blog</Link>
      </section>
    );
  }

  return (
    <article className={styles.page}>
      <Link to="/blogposts" className={styles.backLink}>
        ← Terug naar blog
      </Link>

      <header className={styles.header}>
        <span>MIJN NOTITIES</span>
        <h1>{blogpost.title}</h1>

        <time dateTime={blogpost.publicationDate}>
          {new Date(blogpost.publicationDate).toLocaleDateString("nl-NL", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </time>
      </header>

      <div className={styles.content}>{blogpost.content}</div>

      <Link to="/blogposts" className={styles.backLink}>
        ← Bekijk andere blogposts
      </Link>
    </article>
  );
}

export default BlogDetailPage;
