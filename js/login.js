document.addEventListener("DOMContentLoaded", function () {
  const loginButton = document.getElementById("login-button");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");
  const errorMessage = document.getElementById("error-message");

  function validateForm() {
    let isValid = true;

    emailError.classList.remove("show");
    passwordError.classList.remove("show");
    errorMessage.classList.add("hidden");

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email) {
      emailError.textContent = "Email is required";
      emailError.classList.add("show");
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailError.textContent = "Please enter a valid email";
      emailError.classList.add("show");
      isValid = false;
    }

    if (!password) {
      passwordError.textContent = "Password is required";
      passwordError.classList.add("show");
      isValid = false;
    }

    return isValid;
  }

  function handleLogin() {
    if (!validateForm()) return;

    const email = emailInput.value.trim();

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", email);

    const buttonText = loginButton.querySelector("span span span");
    const originalText = buttonText.textContent;
    buttonText.textContent = "Loading...";

    setTimeout(() => {
      window.location.href = "index.html";
    }, 800);
  }

  loginButton.addEventListener("click", function (e) {
    e.preventDefault();
    handleLogin();
  });

  document
    .getElementById("login-form")
    .addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        handleLogin();
      }
    });

  emailInput.addEventListener("input", () => {
    emailError.classList.remove("show");
    errorMessage.classList.add("hidden");
  });

  passwordInput.addEventListener("input", () => {
    passwordError.classList.remove("show");
    errorMessage.classList.add("hidden");
  });
});
