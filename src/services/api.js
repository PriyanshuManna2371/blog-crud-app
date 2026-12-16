import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

export const getBlogs = () => API.get("/blogs");

export const addBlog = (blog) =>
  API.post("/blogs", blog);

export const updateBlog = (id, blog) =>
  API.put(`/blogs/${id}`, blog);

export const deleteBlog = (id) =>
  API.delete(`/blogs/${id}`);

export default API;