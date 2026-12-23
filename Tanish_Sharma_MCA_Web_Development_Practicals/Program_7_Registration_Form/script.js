const form = document.getElementById("registration-form");
const message = document.getElementById("message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirm-password").value;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let error = "";
  if (!name || !email || !password || !confirmPassword) error = "Please fill in all fields.";
  else if (!emailPattern.test(email)) error = "Please enter a valid email address.";
  else if (password.length < 8) error = "Password must contain at least 8 characters.";
  else if (password !== confirmPassword) error = "Passwords do not match.";

  if (error) {
    message.textContent = error;
    message.className = "error";
  } else {
    message.textContent = `Registration successful. Welcome, ${name}!`;
    message.className = "success";
    form.reset();
  }
});
