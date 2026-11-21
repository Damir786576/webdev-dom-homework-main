
import { postComment, fetchComments } from "../api/api.js";
import { setCommentsData } from "../data/comments-data.js";
import { renderComments } from "../modules/render-comments.js";
import { updatePlaceholder } from "./placeholder.js";

export function initAddComment() {
  const addButton = document.querySelector(".add-form-button");

  addButton.addEventListener("click", () => {
    const nameInput = document.querySelector(".add-form-name");
    const textInput = document.querySelector(".add-form-text");

    const name = nameInput.value.trim();
    const text = textInput.value.trim();

    if (name.length < 3 || text.length < 3) {
      alert("Имя и комментарий должны содержать минимум 3 символа!");
      return;
    }

    addButton.disabled = true;

    postComment({ name, text })
      .then(() => {
        // После успешного добавления получаем обновлённый список
        return fetchComments();
      })
      .then((data) => {
        setCommentsData(data.comments);

        renderComments();

        nameInput.value = "";
        textInput.value = "";

        updatePlaceholder();
      })
      .catch((error) => {
        alert(error.message || "Произошла ошибка при добавлении комментария");
      })
      .finally(() => {
        addButton.disabled = false;
      });
  });
}
