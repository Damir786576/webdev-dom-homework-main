
import { initAddComment } from "./handlers/add-comment.js";
import { initLikeClick } from "./handlers/like-click.js";
import { initCommentClick } from "./handlers/comment-click.js";
import { initPlaceholder } from "./handlers/placeholder.js";
import { loadComments } from "./handlers/load-comments.js";

function initApp() {
  initAddComment();
  initLikeClick();
  initCommentClick();
  initPlaceholder();

  loadComments();
}

initApp();
