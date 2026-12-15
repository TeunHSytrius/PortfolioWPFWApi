import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  createProject,
  deleteProject,
  getProjects,
  updateProject,
  type ProjectWriteData,
} from "../api/projectsApi";
import { ApiError } from "../api/client";
import type { Project } from "../types/Project";
import styles from "./AdminProjectsPage.module.css";

const emptyForm = {
  title: "",
  description: "",
  tags: "",
  goal: "",
  learned: "",
};

function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      try {
        const data = await getProjects(controller.signal);
        setProjects(data);
      } catch {
        if (!controller.signal.aborted) {
          setError("Projecten konden niet worden opgehaald.");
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

  function openCreateForm() {
    setEditingProject(null);
    setFormData(emptyForm);
    setError("");
    setSuccess("");
    setFormOpen(true);
  }

  function openEditForm(project: Project) {
    setEditingProject(project);

    setFormData({
      title: project.title,
      description: project.description,
      tags: project.tags.join(", "),
      goal: project.goal,
      learned: project.learned,
    });

    setError("");
    setSuccess("");
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingProject(null);
    setFormData(emptyForm);
  }

  function handleInputChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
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
    setSaving(true);

    const projectData: ProjectWriteData = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      tags: formData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      goal: formData.goal.trim(),
      learned: formData.learned.trim(),
    };

    try {
      if (editingProject) {
        await updateProject(editingProject.id, projectData);

        setProjects((previous) =>
          previous.map((project) =>
            project.id === editingProject.id
              ? { ...project, ...projectData }
              : project,
          ),
        );

        setSuccess("Project succesvol bijgewerkt.");
      } else {
        const createdProject = await createProject(projectData);

        setProjects((previous) => [...previous, createdProject]);

        setSuccess("Project succesvol aangemaakt.");
      }

      closeForm();
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setError("Je sessie is verlopen. Log opnieuw in.");
      } else if (error instanceof ApiError && error.status === 403) {
        setError("Je hebt geen rechten om projecten te beheren.");
      } else if (error instanceof ApiError) {
        setError(error.message);
      } else {
        setError("Het project kon niet worden opgeslagen.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(project: Project) {
    const confirmed = window.confirm(
      `Weet je zeker dat je "${project.title}" wilt verwijderen?`,
    );

    if (!confirmed) {
      return;
    }

    setError("");
    setSuccess("");
    setDeletingId(project.id);

    try {
      await deleteProject(project.id);

      setProjects((previous) =>
        previous.filter((item) => item.id !== project.id),
      );

      setSuccess(`Project "${project.title}" is verwijderd.`);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setError("Je sessie is verlopen. Log opnieuw in.");
      } else if (error instanceof ApiError && error.status === 403) {
        setError("Je hebt geen rechten om projecten te verwijderen.");
      } else if (error instanceof ApiError) {
        setError(error.message);
      } else {
        setError("Het project kon niet worden verwijderd.");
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
        <span>Projecten</span>
      </div>

      <header className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>TEUN. CONTROL / CONTENT</span>
          <h1>Projecten beheren</h1>
          <p>Beheer de projecten die bezoekers op je portfolio zien.</p>
        </div>

        <button type="button" onClick={openCreateForm}>
          + Nieuw project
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
            <div>
              <span className={styles.eyebrow}>
                {editingProject ? "PROJECT AANPASSEN" : "NIEUW PROJECT"}
              </span>
              <h2>
                {editingProject ? "Project bewerken" : "Project aanmaken"}
              </h2>
            </div>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="title">Projecttitel *</label>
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
              <label htmlFor="description">Beschrijving</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="tags">Technologieën en tags</label>
              <input
                id="tags"
                name="tags"
                type="text"
                value={formData.tags}
                onChange={handleInputChange}
                placeholder="C#, ASP.NET Core, React"
              />
              <span>Gebruik komma's om tags te scheiden.</span>
            </div>

            <div className={styles.field}>
              <label htmlFor="goal">Doel van het project</label>
              <textarea
                id="goal"
                name="goal"
                value={formData.goal}
                onChange={handleInputChange}
                rows={3}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="learned">Wat heb ik geleerd?</label>
              <textarea
                id="learned"
                name="learned"
                value={formData.learned}
                onChange={handleInputChange}
                rows={3}
              />
            </div>

            <div className={styles.formActions}>
              <button type="submit" disabled={saving}>
                {saving
                  ? "Opslaan..."
                  : editingProject
                    ? "Wijzigingen opslaan"
                    : "Project aanmaken"}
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
            <h2>Alle projecten</h2>
          </div>

          <span className={styles.count}>{projects.length} projecten</span>
        </div>

        {loading && (
          <p className={styles.stateMessage} role="status">
            Projecten laden...
          </p>
        )}

        {!loading && projects.length === 0 && (
          <div className={styles.empty}>
            <h3>Nog geen projecten</h3>
            <p>Voeg je eerste project toe aan je portfolio.</p>
            <button type="button" onClick={openCreateForm}>
              Project toevoegen
            </button>
          </div>
        )}

        {!loading && projects.length > 0 && (
          <div className={styles.projectList}>
            {projects.map((project, index) => (
              <article key={project.id} className={styles.projectItem}>
                <span className={styles.projectNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className={styles.projectInfo}>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  {project.tags.length > 0 && (
                    <div className={styles.tags}>
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  )}
                </div>

                <div className={styles.projectActions}>
                  <button
                    type="button"
                    className={styles.editButton}
                    onClick={() => openEditForm(project)}
                    disabled={deletingId !== null}
                  >
                    Bewerken
                  </button>

                  <button
                    type="button"
                    className={styles.deleteButton}
                    onClick={() => void handleDelete(project)}
                    disabled={deletingId !== null}
                  >
                    {deletingId === project.id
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

export default AdminProjectsPage;
