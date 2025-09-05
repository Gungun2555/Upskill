import { Outlet, Link } from "react-router-dom";

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui, Arial, sans-serif", maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}><Link to="/" style={{ textDecoration: "none" }}>UpSkill</Link></h1>
        <nav style={{ display: "flex", gap: 12 }}>
          <Link to="/">Home</Link>
          <Link to="/admin">Admin</Link>
        </nav>
      </header>
      <Outlet />
      <footer style={{ marginTop: 40, fontSize: 12, opacity: 0.7 }}>
        © {new Date().getFullYear()} UpSkill Project
      </footer>
    </div>
  );
}
