import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";

export default function PostsList() {
  const {
    data: posts,
    loading,
    error
  } = useFetch(API_URL + "/posts");

  if (loading) {
    return <p>Chargement...</p>;
  }

  if (error) {
    return <p className="erreur">{error}</p>;
  }

  return (
    <div>
      <h1>Liste des articles</h1>

      {posts.map((post) => (
        <div key={post.id}>
          <h2>{post.title}</h2>

          <p>{post.body}</p>

          <Link to={"/articles/" + post.id}>
            Lire la suite
          </Link>
        </div>
      ))}
    </div>
  );
}