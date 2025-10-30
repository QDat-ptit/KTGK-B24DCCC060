import { Post } from "../types";
import { PostCard } from "../components/PostCard";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface PostListProps {
  posts: Post[];
  onDelete: (id: number) => void;
}

const PostList = ({ posts, onDelete }: PostListProps) => {
  const [filter, setFilter] = useState("");
  const navigate = useNavigate();

  const filteredPosts = posts.filter(p =>
    p.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h2>Danh sách bài viết ({filteredPosts.length})</h2>
      <button onClick={() => navigate("/posts/create")}>Viết bài mới</button>
      <input
        type="text"
        placeholder="Tìm theo tiêu đề..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
      />
      <div className="post-grid">
        {filteredPosts.map(post => (
          <PostCard key={post.id} post={post} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
};

export default PostList;
