// Navbar scroll effect
window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  nav.classList.toggle("scrolled", window.scrollY > 50);
});

// Button click
document.getElementById("ctaBtn").addEventListener("click", () => {
  alert("Booking feature coming soon 🚀");
  document.getElementById("cards").scrollIntoView({ behavior: "smooth" });
});

// Card reveal on scroll
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
  cards.forEach(card => {
    const position = card.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      card.classList.add("show");
    }
  });
});
