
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


import { getUser, logout } from "./modules/auth.js";

function initAuth() {
  const user = getUser();

  const addForm = document.querySelector(".add-form");
  const loginLink = document.querySelector(".login-link");
  const logoutButton = document.querySelector(".logout-button");

  if (user && user.token) {
    addForm.style.display = "block";
    loginLink.style.display = "none";
    logoutButton.style.display = "inline-block";
  } else {
    addForm.style.display = "none";
    loginLink.style.display = "inline-block";
    logoutButton.style.display = "none";
  }

  logoutButton.addEventListener("click", () => {
    logout();
    window.location.reload();
  });
}

initAuth();
initApp();
