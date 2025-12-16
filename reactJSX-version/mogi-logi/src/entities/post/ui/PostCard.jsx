import { useNavigate } from "react-router-dom";
import { UserMeta } from "@/shared";
import "../style/post.css";
import { PostCountGroup } from "./PostCountGroup";

/**
 * Render an interactive post card that navigates to the full post when clicked.
 *
 * @param {{postId: string|number, title: string, content: string, author:object, createdAt:string}} props - Post properties.
 * @param {string|number} props.postId - Unique identifier of the post used for navigation.
 * @param {string} props.title - Post title displayed in the card.
 * @param {string} props.content - Post content preview (may be visually truncated).
 * @param {object} props.author - Author information passed to the UserMeta component.
 * @param {string} props.createdAt - Creation date passed to the UserMeta component.
 * @param {number} props.commentCount - Number of comments displayed in the count group.
 * @param {number} props.likeCount - Number of likes displayed in the count group.
 * @param {number} props.viewCount - Number of views displayed in the count group.
 * @param {boolean} props.liked - Whether the current user has liked the post; controls liked state in the count group.
 * @param {Function} props.onLikeToggle - Callback invoked when the like control is toggled.
 * @returns {JSX.Element} A React element representing the post card.
 */
export function PostCard({
  postId,
  title,
  content,
  author,
  createdAt,
  commentCount,
  likeCount,
  viewCount,
  liked,
  onLikeToggle,
}) {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/post/get/${postId}`);
  };

  return (
    <div className="board-card" onClick={handleClick}>
      <div className="card-img" />
      <div className="card-wrapper">
        {/* 게시글 헤더/내용 */}
        <div className="card-inner">
          <div className="card-title">{title}</div>
          <div className="card-content ellipsis-2">{content}</div>
        </div>
        {/* 사용자 메타 */}
        <div className="card-meta">
          <UserMeta author={author} date={createdAt} />
          <PostCountGroup
            likeCount={likeCount}
            commentCount={commentCount}
            viewCount={viewCount}
            liked={liked}
            onLikeToggle={onLikeToggle}
          />
        </div>
      </div>
    </div>
  );
}