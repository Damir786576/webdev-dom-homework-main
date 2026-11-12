import { commentsData } from "../data/comments-data.js";
import { renderComments } from "../modules/render-comments.js";
import { updatePlaceholder } from "./placeholder.js";

export function initAddComment() {
  const addButton = document.querySelector(".add-form-button");

  addButton.addEventListener("click", () => {
    const nameInput = document.querySelector(".add-form-name");
    const textInput = document.querySelector(".add-form-text");

    const name = nameInput.value.trim();
    const text = textInput.value.trim();

    if (!name || !text) {
      alert("Имя и комментарий обязательны!");
      return;
    }

    const now = new Date();

    const date = now.toLocaleDateString("ru-RU");

    const time = now.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newComment = {
      id: `comment-${Date.now()}`,
      name: name,
      date: date,
      time: time,
      text: text,
      likes: 0,
      liked: false,
    };

    commentsData.push(newComment);

    renderComments();

    nameInput.value = "";
    textInput.value = "";

    updatePlaceholder();
  });
}
