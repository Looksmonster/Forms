document.addEventListener('DOMContentLoaded', () => {
  const nameInput = document.getElementById("name");
  const nameMessage = document.getElementById("nameMessage");
  const surnameInput = document.getElementById("surname");
  const surnameMessage = document.getElementById("surnameMessage");
  const emailInput = document.getElementById("email");
  const emailMessage = document.getElementById("emailMessage");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const form = document.querySelector("form");

  // Живая проверка при вводе
  nameInput.addEventListener("input", () => {
    const name = nameInput.value.trim();
    if (name === '') {
      nameMessage.textContent = "Name cannot be empty";
      nameMessage.style.color = "red";
    } else if (/\d/.test(name)) {
      nameMessage.textContent = "Name cannot contain numbers";
      nameMessage.style.color = "red";
    } else {
      nameMessage.textContent = "";
    }
  });

  surnameInput.addEventListener("input", () => {
    const surname = surnameInput.value.trim();
    if (surname === '') {
      surnameMessage.textContent = "Surname cannot be empty";
      surnameMessage.style.color = "red";
    } else if (/\d/.test(surname)) {
      surnameMessage.textContent = "Surname cannot contain numbers";
      surnameMessage.style.color = "red";
    } else {
      surnameMessage.textContent = "";
    }
  });

  emailInput.addEventListener("input", () => {
    const email = emailInput.value.trim();
    if (email === '') {
      emailMessage.textContent = "Email cannot be empty";
      emailMessage.style.color = "red";
    } else if (!emailRegex.test(email)) {
      emailMessage.textContent = "Invalid email format";
      emailMessage.style.color = "red";
    } else {
      emailMessage.textContent = "";
    }
  });

  // Отправка формы
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;

    const name = nameInput.value.trim();
    const surname = surnameInput.value.trim();
    const email = emailInput.value.trim();

    if (name === '' || /\d/.test(name)) isValid = false;
    if (surname === '' || /\d/.test(surname)) isValid = false;
    if (email === '' || !emailRegex.test(email)) isValid = false;

    if (isValid) {
      alert("Welcome!");
      form.reset();
    }
  });
});