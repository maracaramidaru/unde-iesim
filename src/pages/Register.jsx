
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/Authcontext";
import AccountNavLink from "../components/Accountnavlink";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return;

    if (form.password !== form.confirmPassword) {
      setError("Parolele nu coincid.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      await register(form.name, form.email, form.password);
      navigate("/cont", { replace: true });
    } catch (err) {
      setError(err.message || "Înregistrare eșuată.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">

      <div className="ticker-wrap">
        <div className="ticker-inner">
          {Array(6).fill("✦ CREEAZĂ-ȚI CONT ✦ SALVEAZĂ LOCURI APRECIATE ✦ ȚINE EVIDENȚA VIZITELOR ✦ BUCUREȘTI TONIGHT").join("   ")}
        </div>
      </div>

      <nav className="nav">
        <div className="nav-logo" onClick={() => navigate("/")}>
          UNDE<span>IEȘIM</span>
        </div>
        <div className="nav-links">
          <Link to="/" className="nav-link">Locuri</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <AccountNavLink />
        </div>
      </nav>

      <div className="auth-hero">
        <div className="auth-hero-inner">
          <div className="filter-section-eyebrow">✦ CONT NOU</div>
          <h1 className="auth-hero-title">
            CREEAZĂ-ȚI<br /><span>UN CONT</span>
          </h1>
          <p className="auth-hero-desc">
            Salvează locurile care îți plac și ține evidența celor pe care le-ai vizitat deja.
          </p>
        </div>
      </div>

      <div className="auth-content">
        <div className="filter-panel auth-panel">
          <div className="filter-panel-corner-tl" />
          <div className="filter-panel-corner-br" />
          <div className="filter-panel-eyebrow">✦ ÎNREGISTRARE</div>
          <h3 className="filter-panel-title">Creează cont</h3>
          <div className="filter-panel-divider" />

          <form onSubmit={handleSubmit}>
            <div className="filter-field">
              <label htmlFor="name">Numele tău</label>
              <input
                id="name" name="name" type="text"
                placeholder="Ion Popescu"
                value={form.name} onChange={handleChange}
                className="contact-input" required
              />
            </div>

            <div className="filter-field contact-field-mt">
              <label htmlFor="email">Email</label>
              <input
                id="email" name="email" type="email"
                placeholder="ion@example.com"
                value={form.email} onChange={handleChange}
                className="contact-input" required
              />
            </div>

            <div className="contact-form-row contact-field-mt">
              <div className="filter-field">
                <label htmlFor="password">Parolă</label>
                <input
                  id="password" name="password" type="password"
                  placeholder="Minim 6 caractere"
                  value={form.password} onChange={handleChange}
                  className="contact-input" required minLength={6}
                />
              </div>
              <div className="filter-field">
                <label htmlFor="confirmPassword">Confirmă parola</label>
                <input
                  id="confirmPassword" name="confirmPassword" type="password"
                  placeholder="••••••••"
                  value={form.confirmPassword} onChange={handleChange}
                  className="contact-input" required minLength={6}
                />
              </div>
            </div>

            {error && <p className="contact-form-error">{error}</p>}

            <button type="submit" className="filter-submit-btn" disabled={loading}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
              {loading ? "SE CREEAZĂ..." : "CREEAZĂ CONT ✦"}
            </button>
          </form>

          <p className="auth-switch">
            Ai deja cont? <Link to="/autentificare">Autentifică-te</Link>
          </p>
        </div>
      </div>

      <div className="footer-text-section">
        <div className="footer-big-text">CONT</div>
      </div>

    </div>
  );
}

export default Register;