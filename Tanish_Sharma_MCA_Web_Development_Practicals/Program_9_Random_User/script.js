const button = document.getElementById("load-user");
const picture = document.getElementById("picture");
const nameElement = document.getElementById("name");
const emailElement = document.getElementById("email");
const statusElement = document.getElementById("status");

button.addEventListener("click", async () => {
  statusElement.textContent = "Loading user...";
  button.disabled = true;
  try {
    const response = await fetch("https://randomuser.me/api/");
    if (!response.ok) throw new Error("Unable to fetch user data.");
    const data = await response.json();
    const user = data.results[0];
    nameElement.textContent = `${user.name.title} ${user.name.first} ${user.name.last}`;
    emailElement.textContent = user.email;
    picture.src = user.picture.large;
    picture.alt = `Profile picture of ${user.name.first} ${user.name.last}`;
    statusElement.textContent = "User information loaded successfully.";
  } catch (error) {
    statusElement.textContent = "Could not load user. Please check your internet connection and try again.";
  } finally {
    button.disabled = false;
  }
});
