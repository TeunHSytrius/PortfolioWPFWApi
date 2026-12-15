import { Link } from "react-router-dom";
import type { Blogpost } from "../types/Blogpost";
import styles from "./BlogpostCard.module.css";

interface BlogpostCardProps {
  blogpost: Blogpost;
}

function BlogpostCard({ blogpost }: BlogpostCardProps) {
  const publicationDate = new Date(blogpost.publicationDate);

  return (
    <article className={styles.card}>
      <div className={styles.content}>
        <time dateTime={blogpost.publicationDate}>
          {publicationDate.toLocaleDateString("nl-NL", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </time>

        <h2>{blogpost.title}</h2>

        <p>{blogpost.content}</p>

        <Link to={`/blogposts/${blogpost.id}`}>Lees artikel ↗</Link>
      </div>
    </article>
  );
}

export default BlogpostCard;
