import { loginUser } from "./api/api.js";
import { setUser } from "./modules/auth.js";

const loginForm = document.querySelector(".login-form");
const loginButton = document.querySelector(".login-button");
const loginError = document.querySelector(".login-error");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(loginForm);

  const login = formData.get("login").trim();
  const password = formData.get("password");

  loginError.textContent = "";
  loginButton.disabled = true;

  loginUser({ login, password })
    .then((data) => {
      setUser(data.user);
      window.location.href = "index.html";
    })
    .catch((error) => {
      loginError.textContent = error.message;
    })
    .finally(() => {
      loginButton.disabled = false;
    });
});
