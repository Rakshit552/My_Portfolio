function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

// Theme Toggle
const themeBtn = document.getElementById("themeToggle");

// Load saved theme
if(localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    
  } else {
    localStorage.setItem("theme", "light");
    
  }
});