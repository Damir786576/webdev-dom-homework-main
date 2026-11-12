export function updatePlaceholder() {
  const nameInput = document.querySelector(".add-form-name");
  const textInput = document.querySelector(".add-form-text");

  if (
    nameInput.value.trim() !== "" ||
    textInput.value.trim() !== ""
  ) {
    nameInput.placeholder = "Имя";
    textInput.placeholder = "Комментарий";
  } else {
    nameInput.placeholder = "Введите ваше имя";
    textInput.placeholder = "Введите ваш комментарий";
  }
}

export function initPlaceholder() {
  const nameInput = document.querySelector(".add-form-name");
  const textInput = document.querySelector(".add-form-text");

  nameInput.addEventListener("input", updatePlaceholder);
  textInput.addEventListener("input", updatePlaceholder);
}
