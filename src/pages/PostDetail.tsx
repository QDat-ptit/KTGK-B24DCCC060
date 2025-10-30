import { useParams, useNavigate } from "react-router-dom";
import { Post } from "../types";

interface PostDetailProps {
  posts: Post[];
  onDelete: (id: number) => void;
}

const PostDetail = ({ posts, onDelete }: PostDetailProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === Number(id));

  if (!post) return <p>Bài viết không tồn tại</p>;

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      onDelete(post.id);
      navigate("/");
    }
  };

  return (
    <div>
      <h2>{post.title}</h2>
      <img src={post.thumbnail} alt={post.title} />
      <p>Tác giả: {post.author}</p>
      <p>Ngày đăng: {new Date(post.createdAt).toLocaleDateString()}</p>
      <p>Category: {post.category}</p>
      <p>{post.content}</p>
      <button onClick={() => navigate("/")}>Quay lại</button>
      <button onClick={() => navigate(`/posts/edit/${post.id}`)}>Chỉnh sửa</button>
      <button onClick={handleDelete}>Xóa</button>
    </div>
  );
};

export default PostDetail;
