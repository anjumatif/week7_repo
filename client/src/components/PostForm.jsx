import { useNavigate } from "react-router";
import { useState } from "react";

export default function PostsForm() {
  const [formData, setFormData] = useState();

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    console.log(formData);
  }

  function handleSubmit(e) {
    e.preventDefault();
    fetch("http://localhost:8080/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });
  }
  return (
    <form onSubmit={handleSubmit}>
      <input name="title" onChange={handleChange} />
      <input name="content" onChange={handleChange} />
      <input name="category_id" onChange={handleChange} />
      <button type="submit">Submit</button>
    </form>
  );
}
