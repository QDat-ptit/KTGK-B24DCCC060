import { useParams, useNavigate } from "react-router-dom";
import { PostForm } from "../components/PostForm";
import { Post } from "../types";

interface PostEditProps {
  posts: Post[];
  onUpdate: (id: number, post: Omit<Post, "id" | "createdAt">) => void;
}

const PostEdit = ({ posts, onUpdate }: PostEditProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === Number(id));

  if (!post) return <p>Bài viết không tồn tại</p>;

  const handleSubmit = (updatedPost: Omit<Post, "id" | "createdAt">) => {
    onUpdate(post.id, updatedPost);
    alert("Cập nhật thành công!");
    navigate(`/posts/${post.id}`);
  };

  return <PostForm initialData={post} onSubmit={handleSubmit} onCancel={() => navigate(`/posts/${post.id}`)} />;
};

export default PostEdit;
