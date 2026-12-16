import { useEffect, useState } from "react";

function BlogForm({ onSubmit, editingBlog, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    content: "",
    image: "",
    video: "",
    author: ""
  });

  useEffect(() => {
    if (editingBlog) {
      setForm({
        title: editingBlog.title || "",
        content: editingBlog.content || "",
        image: editingBlog.image || "",
        video: editingBlog.video || "",
        author: editingBlog.author || ""
      });
    } else {
      setForm({
        title: "",
        content: "",
        image: "",
        video: "",
        author: ""
      });
    }
  }, [editingBlog]);

  const wordCount = form.content.trim()
    ? form.content.trim().split(/\s+/).length
    : 0;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      alert("Title and content are required!");
      return;
    }

    if (wordCount > 1000) {
      alert("Blog content cannot exceed 1000 words!");
      return;
    }

    onSubmit(form);

    setForm({
      title: "",
      content: "",
      image: "",
      video: "",
      author: ""
    });
  };

  return (
    <form className="blog-form" onSubmit={handleSubmit}>
      <h2>{editingBlog ? "Edit Blog" : "Create New Blog"}</h2>

      <input
        type="text"
        name="title"
        placeholder="Enter blog title"
        value={form.title}
        onChange={handleChange}
        required
      />

      <textarea
        name="content"
        placeholder="Write your blog content..."
        value={form.content}
        onChange={handleChange}
        required
      />

      <p className={wordCount > 1000 ? "limit-error" : ""}>
        Words: {wordCount}/1000
      </p>

      <input
        type="url"
        name="image"
        placeholder="Image URL (optional)"
        value={form.image}
        onChange={handleChange}
      />

      <input
        type="url"
        name="video"
        placeholder="Video URL (optional)"
        value={form.video}
        onChange={handleChange}
      />

      <input
        type="text"
        name="author"
        placeholder="Author name"
        value={form.author}
        onChange={handleChange}
      />

      <button type="submit" disabled={wordCount > 1000}>
        {editingBlog ? "Update Blog" : "Add Blog"}
      </button>

      {editingBlog && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default BlogForm;