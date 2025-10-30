const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Show table when "İşçilərimiz" clicked
const colleaguesLink = document.getElementById("colleaguesLink");
const mainContent = document.getElementById("mainContent");

colleaguesLink.addEventListener("click", (e) => {
  e.preventDefault();
  mainContent.style.display = "block";
  mainContent.scrollIntoView({ behavior: "smooth" });
});
