import { Outlet, NavLink } from "react-router-dom";
import "./MainLayout.css";

export default function MainLayout() {
  return (
    <>
      <header className="app-header">
        <div className="brand">React Router Lab</div>
        <nav className="navbar">
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>About</NavLink>
          <NavLink to="/users" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Users</NavLink>
        </nav>
      </header>

      <main className="app-main">
        <section className="content-card">
          <Outlet />
        </section>
      </main>

      <footer className="app-footer">
        Built with React Router DOM (v6+)
      </footer>
    </>
  );
}
