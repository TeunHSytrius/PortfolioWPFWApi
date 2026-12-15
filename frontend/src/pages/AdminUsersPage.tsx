import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getAdminUsers,
  updateAdminUserRole,
  lockAdminUser,
  unlockAdminUser,
  deleteAdminUser,
  type AdminUser,
  type ManagedRole,
} from "../api/adminUsersApi";
import { ApiError } from "../api/client";
import styles from "./AdminUsersPage.module.css";

const roles: ManagedRole[] = ["Bezoeker", "Moderator", "Admin"];

function getPrimaryRole(user: AdminUser): ManagedRole | undefined {
  const priority: ManagedRole[] = ["Admin", "Moderator", "Bezoeker"];
  return priority.find((role) => user.roles.includes(role));
}

function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingUserId, setSavingUserId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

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

  const adminCount = users.filter((user) =>
    user.roles.includes("Admin"),
  ).length;

  const moderatorCount = users.filter((user) =>
    user.roles.includes("Moderator"),
  ).length;

  const lockedCount = users.filter((user) => user.isLockedOut).length;

  const filteredUsers = users.filter((user) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      !query ||
      user.email?.toLowerCase().includes(query) ||
      user.userName?.toLowerCase().includes(query);

    const matchesRole = !roleFilter || user.roles.includes(roleFilter);

    const matchesStatus =
      !statusFilter ||
      (statusFilter === "active" && !user.isLockedOut) ||
      (statusFilter === "locked" && user.isLockedOut);

    return matchesSearch && matchesRole && matchesStatus;
  });

  async function executeAction(
    user: AdminUser,
    action: () => Promise<AdminUser | void>,
    message: string,
  ) {
    setError("");
    setSuccess("");
    setSavingUserId(user.id);

    try {
      const updatedUser = await action();

      setUsers((previous) =>
        updatedUser
          ? previous.map((item) =>
              item.id === updatedUser.id ? updatedUser : item,
            )
          : previous.filter((item) => item.id !== user.id),
      );

      setSuccess(message);
    } catch (error) {
      setError(
        error instanceof ApiError
          ? error.message
          : "De actie kon niet worden uitgevoerd.",
      );

      try {
        setUsers(await getAdminUsers());
      } catch {
        setError("De actie is mislukt. Vernieuw de pagina.");
      }
    } finally {
      setSavingUserId(null);
    }
  }

  async function handleRoleChange(user: AdminUser, role: ManagedRole) {
    if (!window.confirm(`Gebruikersrol wijzigen naar ${role}?`)) {
      return;
    }

    await executeAction(
      user,
      () => updateAdminUserRole(user.id, role),
      `Gebruikersrol gewijzigd naar ${role}.`,
    );
  }

  async function handleLock(user: AdminUser) {
    const action = user.isLockedOut ? "deblokkeren" : "blokkeren";

    if (!window.confirm(`Wil je ${user.email ?? user.userName} ${action}?`)) {
      return;
    }

    await executeAction(
      user,
      () =>
        user.isLockedOut ? unlockAdminUser(user.id) : lockAdminUser(user.id),
      user.isLockedOut
        ? "Account succesvol gedeblokkeerd."
        : "Account succesvol geblokkeerd.",
    );
  }

  async function handleDelete(user: AdminUser) {
    if (
      !window.confirm(
        `Wil je ${user.email ?? user.userName} definitief verwijderen?`,
      )
    ) {
      return;
    }

    await executeAction(
      user,
      () => deleteAdminUser(user.id),
      "Account succesvol verwijderd.",
    );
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
          <p>Beheer gebruikers, toegangsrechten en accountstatussen.</p>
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

      {!loading && (
        <section className={styles.statistics} aria-label="Accountstatistieken">
          <div className={styles.statCard}>
            <span>Totaal accounts</span>
            <strong>{users.length}</strong>
          </div>

          <div className={styles.statCard}>
            <span>Administrators</span>
            <strong>{adminCount}</strong>
          </div>

          <div className={styles.statCard}>
            <span>Moderators</span>
            <strong>{moderatorCount}</strong>
          </div>

          <div className={styles.statCard}>
            <span>Geblokkeerd</span>
            <strong>{lockedCount}</strong>
          </div>
        </section>
      )}

      <section className={styles.userSection}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.eyebrow}>OVERZICHT</span>
            <h2>Alle gebruikers</h2>
          </div>

          <span className={styles.count}>
            {filteredUsers.length} van {users.length} accounts
          </span>
        </div>

        <div className={styles.filters}>
          <div>
            <label htmlFor="user-search">Zoeken</label>
            <input
              id="user-search"
              type="search"
              placeholder="Naam of e-mailadres..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div>
            <label htmlFor="role-filter">Gebruikersrol</label>
            <select
              id="role-filter"
              value={roleFilter}
              onChange={(event) => setRoleFilter(event.target.value)}
            >
              <option value="">Alle rollen</option>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="status-filter">Accountstatus</label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="">Alle statussen</option>
              <option value="active">Actief</option>
              <option value="locked">Geblokkeerd</option>
            </select>
          </div>
        </div>

        {loading && (
          <p className={styles.stateMessage} role="status">
            Gebruikers laden...
          </p>
        )}

        {!loading && !error && filteredUsers.length === 0 && (
          <div className={styles.empty}>
            <h3>Geen gebruikers gevonden</h3>
            <p>Er zijn geen accounts die aan de filters voldoen.</p>
          </div>
        )}

        {!loading && filteredUsers.length > 0 && (
          <div className={styles.userList}>
            {filteredUsers.map((user, index) => {
              const currentRole = getPrimaryRole(user);

              const isLastAdmin =
                user.roles.includes("Admin") && adminCount <= 1;

              const isProtected = user.isCurrentUser || isLastAdmin;
              const isBusy = savingUserId !== null;

              return (
                <article key={user.id} className={styles.userItem}>
                  <span className={styles.number}>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className={styles.userInfo}>
                    <div className={styles.userTitle}>
                      <h3>{user.userName ?? "Onbekende gebruiker"}</h3>

                      {user.isCurrentUser && (
                        <span className={styles.currentAccount}>
                          Eigen account
                        </span>
                      )}
                    </div>

                    <p>{user.email ?? "Geen e-mailadres"}</p>

                    <div className={styles.badges}>
                      <span className={styles.currentRole}>
                        {user.roles.join(", ") || "Geen rol"}
                      </span>

                      <span
                        className={
                          user.isLockedOut
                            ? styles.lockedBadge
                            : styles.activeBadge
                        }
                      >
                        {user.isLockedOut ? "Geblokkeerd" : "Actief"}
                      </span>
                    </div>

                    <dl className={styles.userDetails}>
                      <div>
                        <dt>E-mail bevestigd</dt>
                        <dd>{user.emailConfirmed ? "Ja" : "Nee"}</dd>
                      </div>

                      <div>
                        <dt>Mislukte inlogpogingen</dt>
                        <dd>{user.accessFailedCount}</dd>
                      </div>

                      <div>
                        <dt>Blokkeerbeveiliging</dt>
                        <dd>{user.lockoutEnabled ? "Aan" : "Uit"}</dd>
                      </div>

                      {user.isLockedOut && user.lockoutEnd && (
                        <div>
                          <dt>Geblokkeerd tot</dt>
                          <dd>
                            {new Date(user.lockoutEnd).toLocaleString("nl-NL")}
                          </dd>
                        </div>
                      )}
                    </dl>

                    <details className={styles.accountDetails}>
                      <summary>Account-ID</summary>
                      <code>{user.id}</code>
                    </details>
                  </div>

                  <div className={styles.roleControl}>
                    <label htmlFor={`role-${user.id}`}>Gebruikersrol</label>

                    <select
                      id={`role-${user.id}`}
                      value={currentRole ?? ""}
                      disabled={isBusy || isProtected}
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

                    <div className={styles.actions}>
                      <button
                        type="button"
                        className={styles.lockButton}
                        disabled={isBusy || (isProtected && !user.isLockedOut)}
                        onClick={() => void handleLock(user)}
                      >
                        {user.isLockedOut ? "Deblokkeren" : "Blokkeren"}
                      </button>

                      <button
                        type="button"
                        className={styles.deleteButton}
                        disabled={isBusy || isProtected}
                        onClick={() => void handleDelete(user)}
                      >
                        Verwijderen
                      </button>
                    </div>

                    {isProtected && (
                      <span className={styles.protectedLabel}>
                        {user.isCurrentUser
                          ? "Je eigen account is beschermd."
                          : "De laatste Admin is beschermd."}
                      </span>
                    )}

                    {savingUserId === user.id && (
                      <span className={styles.saving} role="status">
                        Wijziging verwerken...
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <p className={styles.note}>
        Alleen administrators kunnen accounts beheren. Het eigen account en de
        laatste Admin zijn beschermd tegen verwijdering, blokkering en verlies
        van de Admin-rol.
      </p>
    </div>
  );
}

export default AdminUsersPage;
