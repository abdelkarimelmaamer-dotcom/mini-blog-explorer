import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <h1>Bienvenue dans MiniBlog Explorer</h1>

      <p>
        Découvrez des articles intéressants
        et explorez les profils des auteurs.
      </p>

      <Link to="/articles">
        Découvrir les articles
      </Link>

    </main>
  );
}