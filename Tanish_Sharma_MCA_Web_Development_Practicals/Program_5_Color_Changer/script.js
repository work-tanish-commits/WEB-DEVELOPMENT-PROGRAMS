const colors = [
  { name: "Coral", value: "#ff7f50" },
  { name: "Light Blue", value: "#add8e6" },
  { name: "Pale Green", value: "#98fb98" },
  { name: "Lavender", value: "#e6e6fa" },
  { name: "Khaki", value: "#f0e68c" },
  { name: "Misty Rose", value: "#ffe4e1" }
];
let currentIndex = -1;
const button = document.getElementById("change-btn");
const colorName = document.getElementById("color-name");
button.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % colors.length;
  const selected = colors[currentIndex];
  document.body.style.backgroundColor = selected.value;
  colorName.textContent = `Current color: ${selected.name}`;
});
