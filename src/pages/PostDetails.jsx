import {
  useParams,
  useNavigate,
  Link
} from "react-router-dom";

import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";

export default function PostDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    data: post,
    loading: loadingPost,
    error: errorPost
  } = useFetch(API_URL + "/posts/" + id);

  const {
    data: comments,
    loading: loadingComments,
    error: errorComments
  } = useFetch(API_URL + "/posts/" + id + "/comments");

  if (loadingPost) {
    return <p>Chargement de l'article...</p>;
  }

  if (errorPost) {
    return <p className="erreur">{errorPost}</p>;
  }

  if (!post || !post.id) {
    return <p className="erreur">Article introuvable !</p>;
  }

  return (
    <div>
      <h1>{post.title}</h1>

      <p>{post.body}</p>

      <p>
        Auteur :
        <Link to={"/auteurs/" + post.userId}>
          Voir le profil de l'auteur
        </Link>
      </p>

      <hr />

      <h2>Commentaires</h2>

      {loadingComments && <p>Chargement des commentaires...</p>}

      {errorComments && <p className="erreur">{errorComments}</p>}

      {!loadingComments && !errorComments && comments.map((comment) => (
        <div key={comment.id}>
          <h3>{comment.name}</h3>

          <p>{comment.body}</p>

          <p>Email : {comment.email}</p>

          <hr />
        </div>
      ))}

      <button onClick={() => navigate(-1)}>
        Retour
      </button>
    </div>
  );
}