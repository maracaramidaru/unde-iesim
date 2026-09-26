
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/Authcontext";
import Home from "./pages/Home";
import Results from "./pages/Results";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Account from "./pages/Account";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/results" element={<Results />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/autentificare" element={<Login />} />
        <Route path="/inregistrare" element={<Register />} />
        <Route path="/cont" element={<Account />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;