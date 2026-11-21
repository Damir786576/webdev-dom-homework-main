import { fetchComments } from "./api/api.js";
import { setCommentsData } from "./data/comments-data.js";
import { renderComments } from "./modules/render-comments.js";

import { initAddComment } from "./handlers/add-comment.js";
import { initLikeClick } from "./handlers/like-click.js";
import { initCommentClick } from "./handlers/comment-click.js";
import { initPlaceholder } from "./handlers/placeholder.js";

function initApp() {
  initAddComment();
  initLikeClick();
  initCommentClick();
  initPlaceholder();

  fetchComments()
    .then((data) => {
      setCommentsData(data.comments);
      renderComments();
    })
    .catch((error) => {
      alert(error.message || "Не удалось загрузить комментарии");
    });
}

initApp();
