import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getAdminUsers,
  updateAdminUserRole,
  type AdminUser,
  type ManagedRole,
} from "../api/adminUsersApi";
import { ApiError } from "../api/client";
import styles from "./AdminUsersPage.module.css";

const roles: ManagedRole[] = ["Bezoeker", "Moderator", "Admin"];

function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingUserId, setSavingUserId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        const data = await getAdminUsers(controller.signal);

        if (!controller.signal.aborted) {
          setUsers(data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof ApiError
              ? error.message
              : "Gebruikers konden niet worden opgehaald.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadUsers();

    return () => controller.abort();
  }, []);

  async function handleRoleChange(user: AdminUser, newRole: ManagedRole) {
    const currentRole = user.roles.find((role) =>
      roles.includes(role as ManagedRole),
    );

    if (currentRole === newRole) {
      return;
    }

    setError("");
    setSuccess("");
    setSavingUserId(user.id);

    try {
      const updatedUser = await updateAdminUserRole(user.id, newRole);

      setUsers((previous) =>
        previous.map((item) =>
          item.id === updatedUser.id ? updatedUser : item,
        ),
      );

      setSuccess(
        `De rol van ${user.email ?? user.userName} is gewijzigd naar ${newRole}.`,
      );
    } catch (error) {
      setError(
        error instanceof ApiError
          ? error.message
          : "De gebruikersrol kon niet worden gewijzigd.",
      );

      try {
        const refreshedUsers = await getAdminUsers();
        setUsers(refreshedUsers);
      } catch {
        // De oorspronkelijke foutmelding blijft zichtbaar.
      }
    } finally {
      setSavingUserId(null);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to="/admin">Dashboard</Link>
        <span>/</span>
        <span>Accounts</span>
      </div>

      <header className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>TEUN. CONTROL / USERS</span>
          <h1>Accounts beheren</h1>
          <p>Bekijk gebruikers en beheer hun toegangsrechten.</p>
        </div>

        <span className={styles.adminLabel}>Admin</span>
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

      <section className={styles.userSection}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.eyebrow}>OVERZICHT</span>
            <h2>Alle gebruikers</h2>
          </div>

          <span className={styles.count}>{users.length} accounts</span>
        </div>

        {loading && (
          <p className={styles.stateMessage} role="status">
            Gebruikers laden...
          </p>
        )}

        {!loading && !error && users.length === 0 && (
          <div className={styles.empty}>
            <h3>Geen gebruikers gevonden</h3>
            <p>Er zijn momenteel geen accounts beschikbaar.</p>
          </div>
        )}

        {!loading && users.length > 0 && (
          <div className={styles.userList}>
            {users.map((user, index) => {
              const currentRole = user.roles.find((role) =>
                roles.includes(role as ManagedRole),
              );

              const isSaving = savingUserId === user.id;

              return (
                <article key={user.id} className={styles.userItem}>
                  <span className={styles.number}>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className={styles.userInfo}>
                    <h3>{user.userName ?? "Onbekende gebruiker"}</h3>
                    <p>{user.email ?? "Geen e-mailadres"}</p>
                    <span className={styles.currentRole}>
                      Huidige rol: {currentRole ?? "Geen rol"}
                    </span>
                  </div>

                  <div className={styles.roleControl}>
                    <label htmlFor={`role-${user.id}`}>Gebruikersrol</label>

                    <select
                      id={`role-${user.id}`}
                      value={currentRole ?? ""}
                      disabled={isSaving || savingUserId !== null}
                      onChange={(event) =>
                        void handleRoleChange(
                          user,
                          event.target.value as ManagedRole,
                        )
                      }
                    >
                      <option value="" disabled>
                        Selecteer een rol
                      </option>

                      {roles.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>

                    {isSaving && (
                      <span className={styles.saving}>Rol opslaan...</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <p className={styles.note}>
        Rollen bepalen welke onderdelen een gebruiker mag beheren. De backend
        controleert deze rechten bij iedere beveiligde API-aanvraag.
      </p>
    </div>
  );
}

export default AdminUsersPage;
