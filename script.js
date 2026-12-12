const form = document.getElementById("signupForm");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const statusMsg = document.getElementById("status");

function setError(input, message) {
  const errorEl = document.getElementById(input.id + "Error");
  errorEl.textContent = message;
  input.classList.add("invalid");
  input.classList.remove("valid");
}

function setSuccess(input) {
  const errorEl = document.getElementById(input.id + "Error");
  errorEl.textContent = "";
  input.classList.remove("invalid");
  input.classList.add("valid");
}

function validateUsername() {
  const val = username.value.trim();

  if (val === "") {
    setError(username, "Username is required.");
    return false;
  }

  if (val.length < 3) {
    setError(username, "Username must be at least 3 characters.");
    return false;
  }

  setSuccess(username);
  return true;
}

function validateEmail() {
  const val = email.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (val === "") {
    setError(email, "Email is required.");
    return false;
  }

  if (!emailPattern.test(val)) {
    setError(email, "Please enter a valid email address.");
    return false;
  }

  setSuccess(email);
  return true;
}

function validatePassword() {
  const val = password.value;

  if (val.length < 8) {
    setError(password, "Password must be at least 8 characters.");
    return false;
  }

  if (!/\d/.test(val)) {
    setError(password, "Password must include at least one number.");
    return false;
  }

  setSuccess(password);
  return true;
}

function validateConfirmPassword() {
  const val = confirmPassword.value;

  if (val === "") {
    setError(confirmPassword, "Please confirm your password.");
    return false;
  }

  if (val !== password.value) {
    setError(confirmPassword, "Passwords do not match.");
    return false;
  }

  setSuccess(confirmPassword);
  return true;
}

// Real-time feedback as the user types
username.addEventListener("input", validateUsername);
email.addEventListener("input", validateEmail);

password.addEventListener("input", () => {
  validatePassword();
  if (confirmPassword.value !== "") {
    validateConfirmPassword();
  }
});

confirmPassword.addEventListener("input", validateConfirmPassword);

// Final check on form submission
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const isFormValid =
    validateUsername() &
    validateEmail() &
    validatePassword() &
    validateConfirmPassword();

  if (isFormValid) {
    statusMsg.textContent = "Form submitted successfully!";
    form.reset();
    document.querySelectorAll("input").forEach((el) => {
      el.classList.remove("valid");
    });
  } else {
    statusMsg.textContent = "";
  }
});
