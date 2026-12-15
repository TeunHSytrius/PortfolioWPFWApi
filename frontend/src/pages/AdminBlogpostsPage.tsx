import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import {
  createBlogpost,
  deleteBlogpost,
  getBlogposts,
  updateBlogpost,
  type BlogpostWriteData,
} from "../api/blogpostsApi";
import { ApiError } from "../api/client";
import type { Blogpost } from "../types/Blogpost";
import styles from "./AdminBlogpostsPage.module.css";

interface BlogpostForm {
  title: string;
  content: string;
  publicationDate: string;
}

const emptyForm: BlogpostForm = {
  title: "",
  content: "",
  publicationDate: "",
};

function toLocalDateTime(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const localDate = new Date(
    date.getTime() - date.getTimezoneOffset() * 60_000,
  );

  return localDate.toISOString().slice(0, 16);
}

function AdminBlogpostsPage() {
  const [blogposts, setBlogposts] = useState<Blogpost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editingBlogpost, setEditingBlogpost] = useState<Blogpost | null>(null);

  const [formData, setFormData] = useState<BlogpostForm>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadBlogposts() {
      try {
        const data = await getBlogposts(controller.signal);
        setBlogposts(data);
      } catch {
        if (!controller.signal.aborted) {
          setError("Blogposts konden niet worden opgehaald.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadBlogposts();

    return () => controller.abort();
  }, []);

  function openCreateForm() {
    setEditingBlogpost(null);
    setFormData({
      ...emptyForm,
      publicationDate: toLocalDateTime(new Date().toISOString()),
    });
    setError("");
    setSuccess("");
    setFormOpen(true);
  }

  function openEditForm(blogpost: Blogpost) {
    setEditingBlogpost(blogpost);
    setFormData({
      title: blogpost.title,
      content: blogpost.content,
      publicationDate: toLocalDateTime(blogpost.publicationDate),
    });
    setError("");
    setSuccess("");
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingBlogpost(null);
    setFormData(emptyForm);
  }

  function handleInputChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    const parsedDate = new Date(formData.publicationDate);

    if (Number.isNaN(parsedDate.getTime())) {
      setError("Vul een geldige publicatiedatum in.");
      return;
    }

    const blogpostData: BlogpostWriteData = {
      title: formData.title.trim(),
      content: formData.content.trim(),
      publicationDate: parsedDate.toISOString(),
    };

    setSaving(true);

    try {
      if (editingBlogpost) {
        await updateBlogpost(editingBlogpost.id, blogpostData);

        setBlogposts((previous) =>
          previous.map((blogpost) =>
            blogpost.id === editingBlogpost.id
              ? { ...blogpost, ...blogpostData }
              : blogpost,
          ),
        );

        setSuccess("Blogpost succesvol bijgewerkt.");
      } else {
        const createdBlogpost = await createBlogpost(blogpostData);

        setBlogposts((previous) => [...previous, createdBlogpost]);

        setSuccess("Blogpost succesvol aangemaakt.");
      }

      closeForm();
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setError("Je sessie is verlopen. Log opnieuw in.");
      } else if (error instanceof ApiError && error.status === 403) {
        setError("Je hebt geen rechten om blogposts te beheren.");
      } else if (error instanceof ApiError) {
        setError(error.message);
      } else {
        setError("De blogpost kon niet worden opgeslagen.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(blogpost: Blogpost) {
    const confirmed = window.confirm(
      `Weet je zeker dat je "${blogpost.title}" wilt verwijderen?`,
    );

    if (!confirmed) {
      return;
    }

    setError("");
    setSuccess("");
    setDeletingId(blogpost.id);

    try {
      await deleteBlogpost(blogpost.id);

      setBlogposts((previous) =>
        previous.filter((item) => item.id !== blogpost.id),
      );

      setSuccess(`Blogpost "${blogpost.title}" is verwijderd.`);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setError("Je sessie is verlopen. Log opnieuw in.");
      } else if (error instanceof ApiError && error.status === 403) {
        setError("Je hebt geen rechten om blogposts te verwijderen.");
      } else if (error instanceof ApiError) {
        setError(error.message);
      } else {
        setError("De blogpost kon niet worden verwijderd.");
      }
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to="/admin">Dashboard</Link>
        <span>/</span>
        <span>Blogposts</span>
      </div>

      <header className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>TEUN. CONTROL / CONTENT</span>
          <h1>Blogposts beheren</h1>
          <p>Beheer de artikelen die bezoekers op je website lezen.</p>
        </div>

        <button type="button" onClick={openCreateForm}>
          + Nieuwe blogpost
        </button>
      </header>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      {success && (
        <p className={styles.success} role="status">
          {success}
        </p>
      )}

      {formOpen && (
        <section className={styles.formSection}>
          <div className={styles.formHeading}>
            <span className={styles.eyebrow}>
              {editingBlogpost ? "ARTIKEL AANPASSEN" : "NIEUW ARTIKEL"}
            </span>
            <h2>
              {editingBlogpost ? "Blogpost bewerken" : "Blogpost aanmaken"}
            </h2>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="title">Titel *</label>
              <input
                id="title"
                name="title"
                type="text"
                value={formData.title}
                onChange={handleInputChange}
                maxLength={150}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="publicationDate">Publicatiedatum *</label>
              <input
                id="publicationDate"
                name="publicationDate"
                type="datetime-local"
                value={formData.publicationDate}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="content">Artikelinhoud *</label>
              <textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleInputChange}
                rows={12}
                required
              />
            </div>

            <div className={styles.formActions}>
              <button type="submit" disabled={saving}>
                {saving
                  ? "Opslaan..."
                  : editingBlogpost
                    ? "Wijzigingen opslaan"
                    : "Blogpost publiceren"}
              </button>

              <button
                type="button"
                className={styles.secondaryButton}
                onClick={closeForm}
                disabled={saving}
              >
                Annuleren
              </button>
            </div>
          </form>
        </section>
      )}

      <section className={styles.listSection}>
        <div className={styles.listHeading}>
          <div>
            <span className={styles.eyebrow}>OVERZICHT</span>
            <h2>Alle blogposts</h2>
          </div>

          <span className={styles.count}>{blogposts.length} artikelen</span>
        </div>

        {loading && (
          <p className={styles.stateMessage} role="status">
            Blogposts laden...
          </p>
        )}

        {!loading && blogposts.length === 0 && (
          <div className={styles.empty}>
            <h3>Nog geen blogposts</h3>
            <p>Schrijf je eerste artikel voor je portfolio.</p>
            <button type="button" onClick={openCreateForm}>
              Blogpost aanmaken
            </button>
          </div>
        )}

        {!loading && blogposts.length > 0 && (
          <div className={styles.blogpostList}>
            {blogposts.map((blogpost, index) => (
              <article key={blogpost.id} className={styles.blogpostItem}>
                <span className={styles.number}>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className={styles.blogpostInfo}>
                  <time dateTime={blogpost.publicationDate}>
                    {new Date(blogpost.publicationDate).toLocaleDateString(
                      "nl-NL",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      },
                    )}
                  </time>

                  <h3>{blogpost.title}</h3>
                  <p>{blogpost.content}</p>
                </div>

                <div className={styles.actions}>
                  <button
                    type="button"
                    className={styles.editButton}
                    onClick={() => openEditForm(blogpost)}
                    disabled={deletingId !== null}
                  >
                    Bewerken
                  </button>

                  <button
                    type="button"
                    className={styles.deleteButton}
                    onClick={() => void handleDelete(blogpost)}
                    disabled={deletingId !== null}
                  >
                    {deletingId === blogpost.id
                      ? "Verwijderen..."
                      : "Verwijderen"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default AdminBlogpostsPage;
