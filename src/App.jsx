import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import PostsList from "./pages/PostsList";
import AuthorsList from "./pages/AuthorsList";
import Favorites from "./pages/Favorites";
import NewPost from "./pages/NewPost";
import PostDetails from "./pages/PostDetails";
import NotFound from "./pages/NotFound";

import "./App.css";

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/articles" element={<PostsList />} />

        <Route path="/articles/:id" element={<PostDetails />} />

        <Route path="/auteurs" element={<AuthorsList />} />

        <Route path="/favoris" element={<Favorites />} />

        <Route path="/nouveau" element={<NewPost />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
