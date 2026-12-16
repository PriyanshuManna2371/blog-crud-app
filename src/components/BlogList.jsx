import BlogCard from "./BlogCard";

function BlogList({ blogs, onEdit, onDelete }) {
  if (blogs.length === 0) {
    return <h3 className="empty">No blogs available.</h3>;
  }

  return (
    <div className="blog-list">
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default BlogList;