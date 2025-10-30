import { useNavigate } from "react-router-dom";
import { PostForm } from "../components/PostForm";
import { Post } from "../types";

interface PostCreateProps {
  onAdd: (post: Omit<Post, "id" | "createdAt">) => void;
}

const PostCreate = ({ onAdd }: PostCreateProps) => {
  const navigate = useNavigate();

  const handleSubmit = (post: Omit<Post, "id" | "createdAt">) => {
    onAdd(post);
    alert("Đăng bài thành công!");
    navigate("/");
  };

  return <PostForm onSubmit={handleSubmit} onCancel={() => navigate("/")} />;
};

export default PostCreate;
