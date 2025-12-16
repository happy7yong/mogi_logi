import "../style/post.css";

/**
 * Renders post content inside a styled wrapper that applies post styling and word-breaking.
 *
 * @param {{content: import('react').ReactNode}} props - Component props containing the node or text to render.
 * @returns {JSX.Element} The wrapper div containing the provided content.
 */
export function PostContent(props) {
  return <div className="post-content-wrapper word-break">{props.content}</div>;
}