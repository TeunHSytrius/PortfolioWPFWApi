import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/authApi";
import { ApiError } from "../api/client";
import styles from "./RegisterPage.module.css";

function RegisterPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("De wachtwoorden komen niet overeen.");
      return;
    }

    setLoading(true);

    try {
      await register({ email, password });

      navigate("/login", {
        replace: true,
        state: {
          message: "Je account is aangemaakt. Je kunt nu inloggen.",
        },
      });
    } catch (error) {
      if (error instanceof ApiError) {
        setError(error.message);
      } else {
        setError("Registreren is momenteel niet mogelijk.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={styles.page}>
      <div className={styles.formContainer}>
        <span className={styles.eyebrow}>NIEUW ACCOUNT</span>

        <h1>Registreren</h1>

        <p className={styles.description}>
          Maak een account aan om gebruik te maken van de beschikbare
          accountfunctionaliteiten.
        </p>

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
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={12}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="confirmPassword">Wachtwoord bevestigen</label>

            <input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              minLength={12}
              required
            />
          </div>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Account aanmaken..." : "Registreren"}
          </button>
        </form>

        <div className={styles.login}>
          <span>Heb je al een account?</span>
          <Link to="/login">Inloggen</Link>
        </div>

        <Link to="/" className={styles.back}>
          ← Terug naar de website
        </Link>
      </div>
    </section>
  );
}

export default RegisterPage;
