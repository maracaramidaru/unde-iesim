
import { Link } from "react-router-dom";
import { useAuth } from "../context/Authcontext";

function AccountNavLink() {
  const { currentUser } = useAuth();

  if (currentUser) {
    return (
      <Link to="/cont" className="nav-link nav-link-account">
        ✦ {currentUser.name.split(" ")[0]}
      </Link>
    );
  }

  return (
    <Link to="/autentificare" className="nav-link">
      Autentificare
    </Link>
  );
}

export default AccountNavLink;