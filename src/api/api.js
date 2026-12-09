const PERSONAL_KEY = "damir-andreev";

const API_URL = `https://wedev-api.sky.pro/api/v1/${PERSONAL_KEY}/comments`;

function handleNetworkError(error) {
  if (error instanceof TypeError) {
    throw new Error(
      "Похоже, у вас пропал интернет. Проверьте подключение и попробуйте ещё раз."
    );
  }

  throw error;
}

export function fetchComments() {
  return fetch(API_URL, {
    method: "GET",
  })
    .then((response) => {
      if (!response.ok) {
        if (response.status === 500) {
          throw new Error(
            "На сервере произошла ошибка. Попробуйте загрузить комментарии позже."
          );
        }

        throw new Error("Не удалось загрузить комментарии.");
      }

      return response.json();
    })
    .catch(handleNetworkError);
}

export function postComment({ text, name }) {
  return fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      text,
      name,
    }),
  })
    .then((response) => {
      return response.json().then((data) => {
        if (!response.ok) {
          if (response.status === 400) {
            throw new Error(
              data.error || "Проверьте длину имени и комментария."
            );
          }

          if (response.status === 500) {
            throw new Error(
              "На сервере произошла ошибка. Попробуйте отправить комментарий позже."
            );
          }

          throw new Error(
            data.error || "Не удалось добавить комментарий."
          );
        }

        return data;
      });
    })
    .catch(handleNetworkError);
}


