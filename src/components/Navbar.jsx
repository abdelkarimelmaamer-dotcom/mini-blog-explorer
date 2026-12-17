import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <h2>MiniBlog Explorer</h2>

      <div className="nav-links">

        <NavLink to="/">Accueil</NavLink>

        <NavLink to="/articles">Articles</NavLink>

        <NavLink to="/auteurs">Auteurs</NavLink>

        <NavLink to="/favoris">Favoris</NavLink>

        <NavLink to="/nouveau">Nouveau</NavLink>

      </div>
    </nav>
  );
}