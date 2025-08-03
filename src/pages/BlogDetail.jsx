

import { useParams, Link } from "react-router-dom";
import { loadBlogs } from "../utils/storage";

export default function BlogDetail() {
  const { id } = useParams();
  const blog = loadBlogs().find((b) => b.id === id);

  if (!blog) return <p className="text-center mt-10 text-gray-600">Blog not found</p>;

  return (
    <div className="max-w-2xl mx-auto p-4">
      <Link to="/" className="text-600 mb-4 block">← Back to posts</Link>
      <h1 className="text-3xl font-bold mb-2">{blog.title}</h1>
      <p className="text-sm text-gray-500 mb-4">{new Date(blog.createdAt).toLocaleString()}</p>
      <p className="text-lg">{blog.content}</p>
    </div>
  );
}
