
const PERSONAL_KEY = "damir-andreev";

const API_URL = `https://wedev-api.sky.pro/api/v1/${PERSONAL_KEY}/comments`;

export function fetchComments() {
  return fetch(API_URL, {
    method: "GET",
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Не удалось загрузить комментарии");
    }

    return response.json();
  });
}

export function postComment({ text, name }) {
  return fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text,
      name,
    }),
  }).then(async (response) => {
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Не удалось добавить комментарий");
    }

    return data;
  });
}
