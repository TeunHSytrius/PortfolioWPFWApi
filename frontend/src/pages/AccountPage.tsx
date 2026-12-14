import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { changePassword, updateUserName } from "../api/authApi";
import { ApiError } from "../api/client";
import { useAuth } from "../context/useAuth";
import styles from "./AccountPage.module.css";

function AccountPage() {
  const { user, isLoading, error: authError, refreshUser } = useAuth();

  const [editingProfile, setEditingProfile] = useState(false);
  const [userName, setUserName] = useState(user?.userName ?? "");
  const [profilePassword, setProfilePassword] = useState("");
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  async function handleProfileSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setProfileError("");
    setProfileSuccess("");
    setProfileLoading(true);

    try {
      await updateUserName(userName, profilePassword);
      await refreshUser();

      setProfilePassword("");
      setEditingProfile(false);
      setProfileSuccess("Je gebruikersnaam is bijgewerkt.");
    } catch (error) {
      setProfileError(
        error instanceof ApiError
          ? error.message
          : "Je profiel kon niet worden bijgewerkt.",
      );
    } finally {
      setProfileLoading(false);
    }
  }

  async function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setPasswordError("");
    setPasswordSuccess("");

    if (newPassword !== confirmPassword) {
      setPasswordError("De nieuwe wachtwoorden komen niet overeen.");
      return;
    }

    setPasswordLoading(true);

    try {
      await changePassword(currentPassword, newPassword);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setPasswordSuccess("Je wachtwoord is succesvol gewijzigd.");
    } catch (error) {
      setPasswordError(
        error instanceof ApiError
          ? error.message
          : "Je wachtwoord kon niet worden gewijzigd.",
      );
    } finally {
      setPasswordLoading(false);
    }
  }

  if (isLoading) {
    return <p role="status">Accountgegevens laden...</p>;
  }

  if (!user) {
    return (
      <section className={styles.page}>
        <h1>Niet ingelogd</h1>
        <p>Log in om je account te bekijken.</p>
        <Link to="/login">Inloggen ↗</Link>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <header className={styles.heading}>
        <span>MIJN ACCOUNT</span>
        <h1>Accountgegevens</h1>
        <p>Beheer je profiel en beveiligingsgegevens.</p>
      </header>

      {authError && (
        <p className={styles.error} role="alert">
          {authError}
        </p>
      )}

      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <div>
            <h2>Profielgegevens</h2>
            <p>Bekijk en wijzig je gebruikersnaam.</p>
          </div>

          {!editingProfile && (
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => {
                setUserName(user.userName ?? "");
                setProfileError("");
                setProfileSuccess("");
                setEditingProfile(true);
              }}
            >
              Bewerken
            </button>
          )}
        </div>

        {profileSuccess && (
          <p className={styles.success} role="status">
            {profileSuccess}
          </p>
        )}

        {profileError && (
          <p className={styles.error} role="alert">
            {profileError}
          </p>
        )}

        {editingProfile ? (
          <form className={styles.form} onSubmit={handleProfileSubmit}>
            <div className={styles.field}>
              <label htmlFor="userName">Gebruikersnaam</label>

              <input
                id="userName"
                type="text"
                value={userName}
                minLength={3}
                maxLength={50}
                onChange={(event) => setUserName(event.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="profilePassword">Huidig wachtwoord</label>

              <input
                id="profilePassword"
                type="password"
                autoComplete="current-password"
                value={profilePassword}
                onChange={(event) => setProfilePassword(event.target.value)}
                required
              />
            </div>

            <div className={styles.actions}>
              <button type="submit" disabled={profileLoading}>
                {profileLoading ? "Opslaan..." : "Wijzigingen opslaan"}
              </button>

              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => {
                  setEditingProfile(false);
                  setProfilePassword("");
                  setProfileError("");
                }}
              >
                Annuleren
              </button>
            </div>
          </form>
        ) : (
          <div className={styles.details}>
            <div className={styles.field}>
              <span>Gebruikersnaam</span>
              <strong>{user.userName ?? "Niet beschikbaar"}</strong>
            </div>

            <div className={styles.field}>
              <span>E-mailadres</span>
              <strong>{user.email ?? "Niet beschikbaar"}</strong>
            </div>

            <p className={styles.note}>
              E-mail wijzigen is nog niet beschikbaar. Hiervoor voegen we eerst
              e-mailverificatie toe.
            </p>
          </div>
        )}
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <div>
            <h2>Wachtwoord wijzigen</h2>
            <p>
              Gebruik je huidige wachtwoord om een nieuw wachtwoord in te
              stellen.
            </p>
          </div>
        </div>

        {passwordSuccess && (
          <p className={styles.success} role="status">
            {passwordSuccess}
          </p>
        )}

        {passwordError && (
          <p className={styles.error} role="alert">
            {passwordError}
          </p>
        )}

        <form className={styles.form} onSubmit={handlePasswordSubmit}>
          <div className={styles.field}>
            <label htmlFor="currentPassword">Huidig wachtwoord</label>

            <input
              id="currentPassword"
              type="password"
              autoComplete="current-password"
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="newPassword">Nieuw wachtwoord</label>

            <input
              id="newPassword"
              type="password"
              autoComplete="new-password"
              minLength={12}
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="confirmPassword">Nieuw wachtwoord bevestigen</label>

            <input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              minLength={12}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />
          </div>

          <p className={styles.note}>
            Het wachtwoord moet minimaal 12 tekens bevatten. De backend
            controleert ook de overige Identity-eisen.
          </p>

          <button type="submit" disabled={passwordLoading}>
            {passwordLoading ? "Wachtwoord wijzigen..." : "Wachtwoord wijzigen"}
          </button>
        </form>
      </section>

      <Link to="/" className={styles.back}>
        ← Terug naar de website
      </Link>
    </section>
  );
}

export default AccountPage;
