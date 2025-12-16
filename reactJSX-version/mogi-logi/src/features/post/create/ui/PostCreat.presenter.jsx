import {
  PostCreateButton,
  PostCreateContentInput,
  PostCreateTitleInput,
} from "@/features/index.js";

/**
 * Render the post creation/edit form with title and content inputs and a submit button.
 *
 * @param {{ error?: string, bind: Record<string, any> }} title - Title field helpers and bindings; `error` is shown as helper text and `bind` spreads input props.
 * @param {{ error?: string, bind: Record<string, any> }} content - Content field helpers and bindings; `error` is shown as helper text and `bind` spreads input props.
 * @param {boolean} canSubmit - Whether the submit button is enabled.
 * @param {() => void} onSubmit - Callback invoked when the submit button is clicked.
 * @param {boolean} isEditMode - If true, the submit button label is "수정" (edit); otherwise it's "등록" (create).
 * @returns {JSX.Element} A React element that renders the title input, content input, and a submit button configured for create or edit mode.
 */
export function PostCreatPresenter({
  title,
  content,
  canSubmit,
  onSubmit,
  isEditMode,
}) {
  return (
    <>
      <div className={"post-wrapper"}>
        <PostCreateTitleInput
          placeholder={"제목"}
          helper={title.error}
          {...title.bind}
        />
        <PostCreateContentInput helper={content.error} {...content.bind} />
      </div>
      <PostCreateButton
        disabled={!canSubmit}
        onClick={onSubmit}
        children={isEditMode ? "수정" : "등록"}
      />
    </>
  );
}