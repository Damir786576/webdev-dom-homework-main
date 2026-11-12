import { commentsData } from "../data/comments-data.js";
import { escapeHTML } from "./escape-html.js";

export function renderComments() {
  const commentsList = document.querySelector(".comments");

  commentsList.innerHTML = "";

  commentsData.forEach((comment) => {
    const commentHTML = `
      <li class="comment" data-comment-id="${escapeHTML(comment.id)}">
        <div class="comment-header">
          <div>${escapeHTML(comment.name)}</div>
          <div>${escapeHTML(comment.date)} ${escapeHTML(comment.time)}</div>
        </div>

        <div class="comment-body">
          <div class="comment-text">${escapeHTML(comment.text)}</div>
        </div>

        <div class="comment-footer">
          <div class="likes">
            <span class="likes-counter">${comment.likes}</span>

            <button
              class="like-button ${comment.liked ? "-active-like" : ""}"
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
