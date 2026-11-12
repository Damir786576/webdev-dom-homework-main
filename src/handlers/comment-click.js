
import { commentsData } from "../data/comments-data.js";
import { updatePlaceholder } from "./placeholder.js";

export function initCommentClick() {
  const commentsList = document.querySelector(".comments");

  commentsList.addEventListener("click", (event) => {
    // Игнорируем нажатия на лайк
    if (event.target.closest(".like-button")) {
      return;
    }

    const commentElement = event.target.closest(".comment");

    if (!commentElement) {
      return;
    }

    const commentId = commentElement.dataset.commentId;

    const comment = commentsData.find(
      (item) => item.id === commentId
    );

    if (!comment) {
      return;
    }

    const nameInput = document.querySelector(".add-form-name");
    const textInput = document.querySelector(".add-form-text");

    nameInput.value = comment.name;
    textInput.value = `> ${comment.text}\n`;

    updatePlaceholder();

    textInput.focus();
    textInput.setSelectionRange(
      textInput.value.length,
      textInput.value.length
    );
  });
}
