
import { getToken } from "../modules/auth.js";

const PERSONAL_KEY = "damir-andreev";

const API_URL = `https://wedev-api.sky.pro/api/v2/${PERSONAL_KEY}`;
const LOGIN_URL = "https://wedev-api.sky.pro/api/user/login";

export function fetchComments() {
  return fetch(`${API_URL}/comments`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Не удалось загрузить комментарии");
      }

      return response.json();
    });
}

export function loginUser({ login, password }) {
  return fetch(LOGIN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      login,
      password,
    }),
  }).then((response) =>
    response.json().then((data) => {
      if (!response.ok) {
        throw new Error(data.error || "Неверный логин или пароль");
      }

      return data;
    }),
  );
}

export function postComment({ text }) {
  const token = getToken();

  if (!token) {
    throw new Error("Для добавления комментария необходимо авторизоваться");
  }

  return fetch(`${API_URL}/comments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      text,
    }),
  }).then((response) =>
    response.json().then((data) => {
      if (!response.ok) {
        throw new Error(data.error || "Не удалось добавить комментарий");
      }

      return data;
    }),
  );
}
