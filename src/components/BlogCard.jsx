function BlogCard({ blog, onEdit, onDelete }) {
  return (
    <div className="blog-card">
      <h3>{blog.title}</h3>

      {blog.image && (
        <img
          src={blog.image}
          alt={blog.title}
          className="blog-image"
        />
      )}

      <p>{blog.content}</p>

      {blog.video && (
        <video controls width="100%">
          <source src={blog.video} />
          Your browser does not support video.
        </video>
      )}

      <p>
        <strong>Author:</strong> {blog.author || "Unknown"}
      </p>

      <p>
        <strong>Date:</strong> {blog.date}
      </p>

      <div className="card-buttons">
        <button onClick={() => onEdit(blog)}>
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(blog.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default BlogCard;