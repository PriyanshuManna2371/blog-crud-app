const STORAGE_KEY = "blog-crud-app-blogs";

async function loadBlogs() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  const response = await fetch("/db.json");
  if (!response.ok) throw new Error("Could not load seed blogs.");
  const data = await response.json();
  const blogs = data.blogs || [];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
  return blogs;
}

function saveBlogs(blogs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
}

function createId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

const API = {
  async get() {
    return { data: await loadBlogs() };
  },

  async post(_path, blog) {
    const blogs = await loadBlogs();
    const created = { ...blog, id: blog.id || createId() };
    saveBlogs([...blogs, created]);
    return { data: created };
  },

  async put(path, blog) {
    const id = decodeURIComponent(path.split("/").pop());
    const blogs = await loadBlogs();
    const updated = blogs.map((item) => String(item.id) === String(id) ? { ...item, ...blog, id: item.id } : item);
    if (!updated.some((item) => String(item.id) === String(id))) throw new Error("Blog not found.");
    saveBlogs(updated);
    return { data: { ...blog, id } };
  },

  async delete(path) {
    const id = decodeURIComponent(path.split("/").pop());
    const blogs = await loadBlogs();
    const remaining = blogs.filter((item) => String(item.id) !== String(id));
    if (remaining.length === blogs.length) throw new Error("Blog not found.");
    saveBlogs(remaining);
    return { data: null };
  },
};

export const getBlogs = () => API.get("/blogs");
export const addBlog = (blog) => API.post("/blogs", blog);
export const updateBlog = (id, blog) => API.put(`/blogs/${encodeURIComponent(id)}`, blog);
export const deleteBlog = (id) => API.delete(`/blogs/${encodeURIComponent(id)}`);

export default API;
