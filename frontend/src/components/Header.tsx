import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import styles from "./Header.module.css";

function Header() {
  const { user, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const canManageContent =
    user?.roles.includes("Moderator") || user?.roles.includes("Admin");

  async function handleLogout() {
    setLoggingOut(true);
    setError("");

    try {
      await logout();
      navigate("/", { replace: true });
    } catch {
      setError("Uitloggen is niet gelukt.");
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <header className={styles.header}>
      <nav className={styles.navigation} aria-label="Hoofdnavigatie">
        <Link to="/" className={styles.brand}>
          teun<span>.</span>
        </Link>

        <div className={styles.links}>
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/projects">Projecten</NavLink>
          <NavLink to="/blogposts">Blog</NavLink>
          <NavLink to="/about">Over mij</NavLink>
        </div>

        <div className={styles.account}>
          {isLoading ? (
            <span className={styles.loading}>Laden...</span>
          ) : user ? (
            <>
              {canManageContent && (
                <Link to="/admin" className={styles.adminLink}>
                  Beheer
                </Link>
              )}

              <Link to="/account" className={styles.accountLink}>
                Account
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
              >
                {loggingOut ? "Uitloggen..." : "Uitloggen"}
              </button>
            </>
          ) : (
            <Link to="/login" className={styles.login}>
              Inloggen
            </Link>
          )}
        </div>
      </nav>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </header>
  );
}

export default Header;
