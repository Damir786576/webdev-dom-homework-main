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

    if (name.length < 3) {
      alert("Имя должно содержать минимум 3 символа!");
      return;
    }

    if (text.length < 3) {
      alert("Комментарий должен содержать минимум 3 символа!");
      return;
    }

    const originalButtonText = addButton.textContent;

    addButton.disabled = true;
    addButton.textContent = "Отправка...";

    postComment({ name, text })
      .then(() => {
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
        alert(error.message);
      })
      .finally(() => {
        addButton.disabled = false;
        addButton.textContent = originalButtonText;
      });
  });
}
