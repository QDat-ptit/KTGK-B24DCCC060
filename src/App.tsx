
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Post } from "./types";
import { Navbar } from "./components/Navbar";
import PostList from "./pages/PostList";
import PostDetail from "./pages/PostDetail";
import PostCreate from "./pages/PostCreate";
import PostEdit from "./pages/PostEdit";


const initialPosts: Post[] = [
  {
    id: 1,
    title: "Bài viết React",
    author: "Nguyễn Văn A",
    thumbnail: "https://via.placeholder.com/150",
    content: "Nội dung chi tiết bài viết React...",
    category: "Công nghệ",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Du lịch Đà Lạt",
    author: "Trần Thị B",
    thumbnail: "https://via.placeholder.com/150",
    content: "Chia sẻ trải nghiệm Đà Lạt...",
    category: "Du lịch",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: "Ẩm thực Sài Gòn",
    author: "Lê Văn C",
    thumbnail: "https://via.placeholder.com/150",
    content: "Khám phá ẩm thực Sài Gòn...",
    category: "Ẩm thực",
    createdAt: new Date().toISOString(),
  },
];

const App = () => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  
  const addPost = (newPost: Omit<Post, "id" | "createdAt">) => {
    const post: Post = {
      id: posts.length ? posts[posts.length - 1].id + 1 : 1,
      createdAt: new Date().toISOString(),
      ...newPost,
    };
    setPosts([...posts, post]);
  };

  
  const updatePost = (id: number, updated: Omit<Post, "id" | "createdAt">) => {
    setPosts(posts.map(p => (p.id === id ? { ...p, ...updated } : p)));
  };

  
  const deletePost = (id: number) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<PostList posts={posts} onDelete={deletePost} />} />
        <Route path="/posts" element={<PostList posts={posts} onDelete={deletePost} />} />
        <Route path="/posts/create" element={<PostCreate onAdd={addPost} />} />
        <Route path="/posts/:id" element={<PostDetail posts={posts} onDelete={deletePost} />} />
        <Route path="/posts/edit/:id" element={<PostEdit posts={posts} onUpdate={updatePost} />} />
      </Routes>
    </Router>
  );
};

export default App; 
