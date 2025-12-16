import { Banner } from "@/shared/ui/banner/banner.jsx";
import { PostCard, PostCardProps } from "@/entities/index.js";
import { PostCreateNavButton } from "@/features/index.js";

/**
 * Render the home feed UI: banner, vertical list of post cards, a loader spacer, and a post-create button.
 *
 * @param {Array<Object>} pages - Array of page objects; each page must have a `content` array of post objects to render as post cards.
 * @param {import('react').Ref<any>} loaderRef - Ref attached to the loader spacer div used for intersection/scroll loading.
 * @returns {JSX.Element} The rendered home feed element.
 */
export function HomeFeedPresenter({ pages, loaderRef }) {
  return (
    <div>
      <Banner />
      <div className="post-wrapper">
        <div
          style={{ display: "flex", gap: "40px", "flex-direction": "column" }}
        >
          {pages?.map((page) =>
            page.content.map((post) => {
              const postCard = PostCardProps(post);
              return (
                <PostCard
                  key={postCard.postId}
                  {...postCard}
                  likeColor={"var(--color-meta-gray)"}
                />
              );
            }),
          )}

          <div ref={loaderRef} style={{ height: "50px" }} />
        </div>

        <PostCreateNavButton />
      </div>
    </div>
  );
}