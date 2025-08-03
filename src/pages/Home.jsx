import { useEffect, useState } from "react";
import BlogCard from "../components/BlogCard";
import BlogModal from "../components/BlogModal";
import { loadBlogs, saveBlogs } from "../utils/storage";
import { Button } from "@/components/ui/button";


export default function Home() {
  const [blogs, setBlogs] = useState([]);
  const [visibleCount, setVisibleCount] = useState(5);
  
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const stored = loadBlogs();
    setBlogs(stored);
  }, []);

  const handleAddBlog = (blog) => {
    const updated = [blog, ...blogs];
    setBlogs(updated);
    saveBlogs(updated);
    setIsModalOpen(false); 
  };

  const handleScroll = () => {
    if (
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - 10
    ) {
      setVisibleCount((prev) => prev + 5);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <header className="mb-8 text-center">
        <h1 className="text-4xl">B L O G S P H E R E </h1>
        <p className="mt-2 text-lg text-gray-600">Welcome to BlogSphere!</p>
 
         <Button variant="ghost" onClick={() => setIsModalOpen(true)}>+ Create a blog</Button>

      </header>

      
      <div className="space-y-4">
        {blogs.slice(0, visibleCount).map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
        {visibleCount < blogs.length && (
          <p className="text-center text-gray-500">Loading more...</p>
        )}
      </div>

      <BlogModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddBlog}
      />
    </div>
  );
}

