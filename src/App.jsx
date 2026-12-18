import { useCallback, useEffect, useState } from "react";
import BlogForm from "./components/BlogForm";
import BlogList from "./components/BlogList";
import {
  getBlogs,
  addBlog,
  updateBlog,
  deleteBlog
} from "./services/api";
import "./App.css";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [editingBlog, setEditingBlog] = useState(null);

  // Fetch blogs
  const fetchBlogs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getBlogs();
      setBlogs(response.data);
    } catch {
      setError("Failed to load blogs. Please check your server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => fetchBlogs(), 0);
    return () => clearTimeout(timer);
  }, [fetchBlogs]);

  // Add or update blog
  const handleSubmit = async (formData) => {
    try {
      setError("");

      if (editingBlog) {
        const updatedBlog = {
          ...editingBlog,
          ...formData
        };

        await updateBlog(editingBlog.id, updatedBlog);
        setEditingBlog(null);
      } else {
        const newBlog = {
          ...formData,
          date: new Date().toISOString().split("T")[0]
        };

        await addBlog(newBlog);
      }

      await fetchBlogs();
    } catch {
      setError("Unable to save blog. Please try again.");
    }
  };

  // Edit blog
  const handleEdit = (blog) => {
    setEditingBlog(blog);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete blog
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      setError("");
      await deleteBlog(id);
      await fetchBlogs();
    } catch {
      setError("Unable to delete blog.");
    }
  };

  // Search blog
  const filteredBlogs = blogs.filter((blog) => {
    const keyword = search.toLowerCase();

    return (
      blog.title.toLowerCase().includes(keyword) ||
      blog.content.toLowerCase().includes(keyword) ||
      (blog.author || "").toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="app">

      <header className="header">
        <h1>My Blog Application</h1>
        <p>Create, Read, Update and Delete Blog Posts</p>
      </header>

      <main className="container">

        <BlogForm
          key={editingBlog?.id || "new-blog"}
          onSubmit={handleSubmit}
          editingBlog={editingBlog}
          onCancel={() => setEditingBlog(null)}
        />

        <section className="blogs-section">

          <h2>All Blog Posts</h2>

          <input
            type="text"
            className="search-box"
            placeholder="Search blogs by title, content or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {loading && (
            <p className="loading">Loading blogs...</p>
          )}

          {error && (
            <p className="error">{error}</p>
          )}

          {!loading && !error && (
            <BlogList
              blogs={filteredBlogs}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}

        </section>

      </main>

      <footer>
        <p>© 2026 My Blog Application | React CRUD Project</p>
      </footer>

    </div>
  );
}

export default App;