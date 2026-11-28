import { fetchComments } from "../api/api.js";
import { setCommentsData } from "../data/comments-data.js";
import { renderComments } from "../modules/render-comments.js";

export function loadComments() {
  const loadingElement = document.querySelector(".comments-loading");

  loadingElement.style.display = "block";

  fetchComments()
    .then((data) => {
      setCommentsData(data.comments);

      renderComments();

      loadingElement.style.display = "none";
    })
    .catch((error) => {
      loadingElement.textContent =
        error.message || "Не удалось загрузить комментарии";
    });
}
