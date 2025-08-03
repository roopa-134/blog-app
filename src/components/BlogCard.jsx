import { Link } from "react-router-dom";

export default function BlogCard({ blog }) {
  return (
    <Link to={`/post/${blog.id}`} className="block border p-4 rounded shadow hover:shadow-lg transition">
      <h2 className="text-xl font-semibold">{blog.title}</h2>
      <p className="text-sm text-gray-600 mt-2">{new Date(blog.createdAt).toLocaleString()}</p>
    </Link>
  );
}
