import { useState, useEffect } from "react";

import { Link } from "react-router-dom";

export default function Articles() {

  const [articles, setArticles] = useState([]);

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(response => response.json())
      .then(data => setArticles(data));

  }, []);

  return (
    <div>
      <h1>Liste des articles</h1>

      {articles.map(article => (
        <div key={article.id}>
          <h2>{article.title}</h2>
          <p>{article.body}</p>
        </div>
      ))}

    </div>
  );
}