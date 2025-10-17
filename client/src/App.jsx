import { BrowserRouter, Route, Routes, Link } from "react-router";
import PostsPage from "./pages/PostsPage";
import IndividualPosts from "./pages/IndividualPosts";
import "./App.css";

export default function App() {
  return (
    <div>
      <BrowserRouter>
        {/* <Link to="/PostsPage">POSTS PAGE</Link>
        <Link to="/IndividualPosts">INDIVIDUAL POSTS</Link> */}
        <Routes>
          <Route path="/" element={<p>Home Page</p>}></Route>
          <Route path="/posts" element={<PostsPage />} />
          <Route path="/posts/:id" element={<IndividualPosts />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
