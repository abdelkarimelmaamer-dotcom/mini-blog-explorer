import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";

export default function AuthorsList() {
  const {
    data: authors,
    loading,
    error
  } = useFetch(API_URL + "/users");

  if (loading) {
    return <p>Chargement des auteurs...</p>;
  }

  if (error) {
    return <p className="erreur">{error}</p>;
  }

  return (
    <div>
      <h1>Liste des auteurs</h1>

      {authors.map((author) => (
        <div key={author.id}>
          <h2>{author.name}</h2>

          <p>Email : {author.email}</p>

          <p>Ville : {author.address.city}</p>

          <Link to={"/auteurs/" + author.id}>
            Voir le profil
          </Link>
        </div>
      ))}
    </div>
  );
}