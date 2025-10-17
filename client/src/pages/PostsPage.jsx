import { useSearchParams, Link } from "react-router";
import PostsForm from "../components/PostForm";
import { useEffect, useState } from "react";

export default function PostsPage() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("https://week7-repo.onrender.com/posts/");
      const data = await res.json();
      console.log(data);
      setPosts(data);
    }
    fetchData();
    const intervalID = setInterval(fetchData, 2000);

    return function () {
      clearInterval(intervalID);
    };
  }, []);

  return (
    <div>
      <PostsForm />
      {posts.map((post) => (
        <Link to={"/posts/${post.id}"}>{post.title}</Link>
      ))}
    </div>
  );
}
