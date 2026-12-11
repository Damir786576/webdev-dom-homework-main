
import { commentsData, setCommentsData } from "../data/comments-data.js";
import { renderComments } from "../modules/render-comments.js";
import { toggleLike } from "../api/api.js";

export function initLikeClick() {
  const commentsList = document.querySelector(".comments");

  commentsList.addEventListener("click", (event) => {
    const likeButton = event.target.closest(".like-button");

    if (!likeButton) {
      return;
    }

    event.stopPropagation();

    const commentElement = likeButton.closest(".comment");
    const commentId = commentElement.dataset.commentId;

    const comment = commentsData.find(
      (item) => String(item.id) === String(commentId)
    );

    if (!comment) {
      return;
    }

    if (likeButton.disabled) {
      return;
    }

    likeButton.disabled = true;

    toggleLike(commentId)
      .then((data) => {
        const updatedComment = commentsData.map((item) => {
          if (String(item.id) === String(commentId)) {
            return {
              ...item,
              likes: data.result.likes,
              isLiked: data.result.isLiked,
            };
          }

          return item;
        });

        setCommentsData(updatedComment);

        renderComments();
      })
      .catch((error) => {
        alert(error.message);
        likeButton.disabled = false;
      });
  });
}

