import { commentsData } from "../data/comments-data.js";
import { escapeHTML } from "./escape-html.js";

export function renderComments() {
  const commentsList = document.querySelector(".comments");

  commentsList.innerHTML = "";

  commentsData.forEach((comment) => {
    const date = new Date(comment.date);

    const formattedDate = date.toLocaleDateString("ru-RU");

    const formattedTime = date.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const commentHTML = `
      <li class="comment" data-comment-id="${escapeHTML(comment.id)}">
        <div class="comment-header">
          <div>${escapeHTML(comment.author.name)}</div>
          <div>${formattedDate} ${formattedTime}</div>
        </div>  

        <div class="comment-body">
          <div class="comment-text">${escapeHTML(comment.text)}</div>
        </div>

        <div class="comment-footer">
          <div class="likes">
            <span class="likes-counter">${comment.likes}</span>

            <button
              class="like-button ${comment.isLiked ? "-active-like" : ""}"
              aria-label="Поставить лайк"
              type="button"
            ></button>
          </div>
        </div>
      </li>
    `;

    commentsList.insertAdjacentHTML("beforeend", commentHTML);
  });
}
