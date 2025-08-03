import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"





export default function BlogModal({ isOpen, onClose, onAdd }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setTitle("");
      setContent("");
    }
  }, [isOpen]);

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) return;
    const newBlog = {
      id: uuidv4(),
      title,
      content,
      createdAt: new Date().toISOString(),
    };
    onAdd(newBlog);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
        <h2 className="text-lg font-semibold mb-4">Create a Blog</h2>
         <Input type="text" id="title" placeholder="Title"  value={title}
          onChange={(e) => setTitle(e.target.value)} />
        <Textarea placeholder="Shoot your thoughts!" value={content}
          onChange={(e) => setContent(e.target.value)} />
        <div className="flex justify-end gap-2">
          <Button variant="destructive" onClick={onClose}>Discard</Button>
          <Button variant="secondary" onClick={handleSubmit}>Post</Button>
        </div>
      </div>
    </div>
  );
}
