import { renderComments } from "./modules/render-comments.js";
import { initAddComment } from "./handlers/add-comment.js";
import { initLikeClick } from "./handlers/like-click.js";
import { initCommentClick } from "./handlers/comment-click.js";
import { initPlaceholder } from "./handlers/placeholder.js";

renderComments();

// Подключение обработчиков
initAddComment();
initLikeClick();
initCommentClick();
initPlaceholder();
