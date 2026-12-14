import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { login } from "../api/authApi";
import { ApiError } from "../api/client";
import { useAuth } from "../context/useAuth";
import styles from "./LoginPage.module.css";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { refreshUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const registrationMessage = (location.state as { message?: string } | null)
    ?.message;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login({ email, password });
      await refreshUser();

      navigate("/", { replace: true });
    } catch (error) {
      if (error instanceof ApiError) {
        setError(
          error.status === 401
            ? "Het e-mailadres of wachtwoord is onjuist."
            : error.message,
        );
      } else {
        setError("De server is momenteel niet bereikbaar.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={styles.page}>
      <div className={styles.formContainer}>
        <span className={styles.eyebrow}>WELKOM TERUG</span>

        <h1>Inloggen</h1>

        <p className={styles.description}>
          Log in op je account om verder te gaan.
        </p>

        {registrationMessage && (
          <p className={styles.success} role="status">
            {registrationMessage}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="email">E-mailadres</label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="naam@voorbeeld.nl"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Wachtwoord</label>

            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Je wachtwoord"
              required
            />
          </div>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Inloggen..." : "Inloggen"}
          </button>
        </form>

        <div className={styles.register}>
          <span>Nog geen account?</span>
          <Link to="/register">Registreren</Link>
        </div>

        <Link to="/" className={styles.back}>
          ← Terug naar de website
        </Link>
      </div>
    </section>
  );
}

export default LoginPage;
