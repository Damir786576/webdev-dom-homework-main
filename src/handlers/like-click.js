import { commentsData } from "../data/comments-data.js";
import { renderComments } from "../modules/render-comments.js";

export function initLikeClick() {
  const commentsList = document.querySelector(".comments");

  commentsList.addEventListener("click", (event) => {
    const likeButton = event.target.closest(".like-button");

    if (!likeButton) {
      return;
    }

    // Останавливаем всплытие события
    event.stopPropagation();

    const commentElement = likeButton.closest(".comment");
    const commentId = commentElement.dataset.commentId;

    const comment = commentsData.find(
      (item) => item.id === commentId
    );

    if (!comment) {
      return;
    }

    comment.liked = !comment.liked;

    comment.likes = comment.liked
      ? comment.likes + 1
      : comment.likes - 1;

    renderComments();
  });
}
