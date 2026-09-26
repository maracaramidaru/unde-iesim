
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/Authcontext";
import places from "../data/places";
import PlaceCard from "../components/PlaceCard";

function Account() {
  const navigate = useNavigate();
  const { currentUser, loading, logout } = useAuth();
  const [tab, setTab] = useState("liked");

  useEffect(() => {
    if (!loading && !currentUser) {
      navigate("/autentificare", { replace: true, state: { from: "/cont" } });
    }
  }, [loading, currentUser, navigate]);

  if (loading || !currentUser) return null;

  const likedPlaces = places.filter((p) => currentUser.liked.includes(p.id));
  const visitedPlaces = places.filter((p) => currentUser.visited.includes(p.id));

  function handleLogout() {
    logout();
    navigate("/");
  }

  const activePlaces = tab === "liked" ? likedPlaces : visitedPlaces;

  return (
    <div className="account-page">

      <div className="ticker-wrap">
        <div className="ticker-inner">
          {Array(6).fill(`✦ CONTUL LUI ${currentUser.name.toUpperCase()} ✦ LOCURI APRECIATE ✦ LOCURI VIZITATE`).join("   ")}
        </div>
      </div>

      <nav className="nav">
        <div className="nav-logo" onClick={() => navigate("/")}>
          UNDE<span>IEȘIM</span>
        </div>
        <div className="nav-links">
          <Link to="/" className="nav-link">Locuri</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <span className="nav-link nav-link-active">Cont</span>
        </div>
      </nav>

      <div className="account-hero">
        <div className="account-hero-inner">
          <div className="filter-section-eyebrow">✦ CONTUL MEU</div>
          <h1 className="account-hero-title">
            SALUT,<br /><span>{currentUser.name.split(" ")[0].toUpperCase()}</span>
          </h1>
          <div className="account-user-card">
            <div className="account-user-row">
              <span className="account-user-label">Nume</span>
              <span className="account-user-value">{currentUser.name}</span>
            </div>
            <div className="account-user-row">
              <span className="account-user-label">Email</span>
              <span className="account-user-value">{currentUser.email}</span>
            </div>
            <button className="account-logout-btn" onClick={handleLogout}>
              DECONECTARE
            </button>
          </div>
        </div>
      </div>

      <div className="account-content">
        <div className="account-stats">
          <div className="account-stat">
            <div className="account-stat-num">{likedPlaces.length}</div>
            <div className="account-stat-label">Locuri apreciate</div>
          </div>
          <div className="account-stat">
            <div className="account-stat-num">{visitedPlaces.length}</div>
            <div className="account-stat-label">Locuri vizitate</div>
          </div>
        </div>

        <div className="account-tabs">
          <button
            className={`account-tab ${tab === "liked" ? "active" : ""}`}
            onClick={() => setTab("liked")}
          >
            ♥ APRECIATE ({likedPlaces.length})
          </button>
          <button
            className={`account-tab ${tab === "visited" ? "active" : ""}`}
            onClick={() => setTab("visited")}
          >
            ✓ VIZITATE ({visitedPlaces.length})
          </button>
        </div>

        {activePlaces.length > 0 ? (
          <div className="home-cards-grid">
            {activePlaces.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        ) : (
          <div className="account-empty">
            <div className="account-empty-icon">{tab === "liked" ? "♥" : "✓"}</div>
            <p className="account-empty-text">
              {tab === "liked"
                ? "Nu ai apreciat încă niciun loc. Apasă pe inimă pe un card ca să-l salvezi aici."
                : "Nu ai marcat încă niciun loc ca vizitat. Apasă pe bifă pe un card pentru asta."}
            </p>
            <button className="home-section-cta" onClick={() => navigate("/")}>
              Explorează locuri →
            </button>
          </div>
        )}
      </div>

      <div className="footer-text-section">
        <div className="footer-big-text">CONT</div>
      </div>

    </div>
  );
}

export default Account;