const form = document.getElementById("user-form");
const errorMessage = document.getElementById("error-message");
const successMessage = document.getElementById("success-message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  errorMessage.style.display = "none";
  successMessage.style.display = "none";

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const userInput = document.getElementById("user");
  const passwordInput = document.getElementById("password");
  const password2Input = document.getElementById("password2");

  const name = nameInput ? nameInput.value.trim() : "";
  const email = emailInput ? emailInput.value.trim() : "";
  const user = userInput ? userInput.value.trim() : "";
  const password = passwordInput ? passwordInput.value.trim() : "";
  const password2 = password2Input ? password2Input.value.trim() : "";

  if (!name || !email || !user || !password || !password2) {
    errorMessage.textContent = "Erro: favor preencher os campos corretamente";
    errorMessage.style.display = "block";
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errorMessage.textContent = "Erro: Insira um endereço de E-mail válido.";
    errorMessage.style.display = "block";
    return;
  }

  if (password.length < 8) {
    errorMessage.textContent =
      "Erro: A senha deve possuir pelo menos 8 dígitos.";
    errorMessage.style.display = "block";
    return;
  }

  if (password !== password2) {
    errorMessage.textContent = "As senhas não coincidem.";
    errorMessage.style.display = "block";
    return;
  }

  successMessage.textContent = "Sucesso: Cadastro realizado";
  successMessage.style.display = "block";
});
