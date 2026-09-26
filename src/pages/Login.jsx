
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/Authcontext";
import AccountNavLink from "../components/Accountnavlink";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const redirectTo = location.state?.from || "/cont";

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.email || !form.password) return;

    setLoading(true);
    setError("");
    try {
      await login(form.email, form.password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || "Autentificare eșuată.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">

      <div className="ticker-wrap">
        <div className="ticker-inner">
          {Array(6).fill("✦ CONTUL TĂU ✦ LOCURI APRECIATE ✦ LOCURI VIZITATE ✦ BUCUREȘTI TONIGHT").join("   ")}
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
          <div className="filter-section-eyebrow">✦ BINE AI REVENIT</div>
          <h1 className="auth-hero-title">
            AUTENTIFICĂ-TE<br /><span>ÎN CONT</span>
          </h1>
          <p className="auth-hero-desc">
            Intră în cont ca să vezi locurile apreciate și pe cele vizitate deja.
          </p>
        </div>
      </div>

      <div className="auth-content">
        <div className="filter-panel auth-panel">
          <div className="filter-panel-corner-tl" />
          <div className="filter-panel-corner-br" />
          <div className="filter-panel-eyebrow">✦ AUTENTIFICARE</div>
          <h3 className="filter-panel-title">Intră în cont</h3>
          <div className="filter-panel-divider" />

          <form onSubmit={handleSubmit}>
            <div className="filter-field">
              <label htmlFor="email">Email</label>
              <input
                id="email" name="email" type="email"
                placeholder="ion@example.com"
                value={form.email} onChange={handleChange}
                className="contact-input" required
              />
            </div>

            <div className="filter-field contact-field-mt">
              <label htmlFor="password">Parolă</label>
              <input
                id="password" name="password" type="password"
                placeholder="••••••••"
                value={form.password} onChange={handleChange}
                className="contact-input" required
              />
            </div>

            {error && <p className="contact-form-error">{error}</p>}

            <button type="submit" className="filter-submit-btn" disabled={loading}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" y1="12" x2="3" y2="12" />
              </svg>
              {loading ? "SE VERIFICĂ..." : "AUTENTIFICARE ✦"}
            </button>
          </form>

          <p className="auth-switch">
            Nu ai cont încă? <Link to="/inregistrare">Creează unul</Link>
          </p>
        </div>
      </div>

      <div className="footer-text-section">
        <div className="footer-big-text">CONT</div>
      </div>

    </div>
  );
}

export default Login;