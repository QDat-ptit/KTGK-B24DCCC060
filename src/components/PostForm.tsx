import { useState } from "react";
import { Post } from "../types";

interface PostFormProps {
  initialData?: Post;
  onSubmit: (post: Omit<Post, "id" | "createdAt">) => void;
  onCancel: () => void;
}

export const PostForm = ({ initialData, onSubmit, onCancel }: PostFormProps) => {
  const [title, setTitle] = useState(initialData?.title || "");
  const [author, setAuthor] = useState(initialData?.author || "");
  const [thumbnail, setThumbnail] = useState(initialData?.thumbnail || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [category, setCategory] = useState(initialData?.category || "Công nghệ");

  const handleSubmit = () => {
    if (title.length < 10) return alert("Tiêu đề ít nhất 10 ký tự");
    if (author.length < 3) return alert("Tác giả ít nhất 3 ký tự");
    if (content.length < 50) return alert("Nội dung ít nhất 50 ký tự");

    onSubmit({ title, author, thumbnail, content, category });
  };

  return (
    <div className="post-form">
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Tiêu đề" />
      <input value={author} onChange={e => setAuthor(e.target.value)} placeholder="Tác giả" />
      <input value={thumbnail} onChange={e => setThumbnail(e.target.value)} placeholder="URL ảnh thumbnail" />
      <textarea value={content} onChange={e => setContent(e.target.value)} rows={10} placeholder="Nội dung bài viết" />
      <select value={category} onChange={e => setCategory(e.target.value as Post["category"])}>
        <option value="Công nghệ">Công nghệ</option>
        <option value="Du lịch">Du lịch</option>
        <option value="Ẩm thực">Ẩm thực</option>
        <option value="Đời sống">Đời sống</option>
        <option value="Khác">Khác</option>
      </select>
      <button onClick={handleSubmit}>Đăng bài</button>
      <button onClick={onCancel}>Hủy</button>
    </div>
  );
};
