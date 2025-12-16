import {
  PostComments,
  PostHeader,
  ScrollProgressBar,
} from "@/widgets/index.js";
import { PostContent, PostCountGroup } from "@/entities/index.js";

/**
 * Render a detailed post view composed of a scroll progress bar, header, content,
 * count group (likes), and comments section.
 *
 * @param {Object} props
 * @param {Object} props.headerProps - Props forwarded to PostHeader; also passed as the `post` prop to PostComments.
 * @param {Object} props.contentProps - Props forwarded to PostContent.
 * @param {Object} props.countProps - Props forwarded to PostCountGroup.
 * @param {boolean} props.liked - Current like state passed to PostCountGroup.
 * @param {(event: any) => void} props.onLikeToggle - Handler invoked by PostCountGroup to toggle like state.
 * @param {() => void} props.onRefresh - Handler invoked by PostComments when it loads/refreshes.
 * @returns {JSX.Element} The composed post detail React element.
 */
export function PostDetailPresenter({
  headerProps,
  contentProps,
  countProps,
  liked,
  onLikeToggle,
  onRefresh,
}) {
  return (
    <div className={"post-wrapper"}>
      <ScrollProgressBar />

      <PostHeader {...headerProps} />
      <PostContent {...contentProps} />
      <PostCountGroup
        {...countProps}
        liked={liked}
        onLikeToggle={onLikeToggle}
        likeColor={"var(--color-primary)"}
      />

      <hr />

      {/*props로 가공되지 않았음 */}
      <PostComments post={headerProps} onLoad={onRefresh} />
    </div>
  );
}