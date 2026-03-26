// MENU TOGGLE
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.style.display =
    mobileMenu.style.display === "flex" ? "none" : "flex";
});

// ===== SEARCH BY CAR NAME =====
const searchInput = document.getElementById("searchInput");
const carCards = document.querySelectorAll(".car-card");

searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.toLowerCase();

  carCards.forEach(card => {
    const carName = card.dataset.name.toLowerCase();

    if (carName.includes(searchValue)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

// REAL MAP
const map = L.map("map").setView([28.6139, 77.2090], 10);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);
L.marker([28.6139, 77.2090]).addTo(map).bindPopup("Pick-up Location");
// ===== VIEW DEAL BUTTON WITH LINK =====
const viewButtons = document.querySelectorAll(".view-btn");

viewButtons.forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".car-card");
    const link = card.dataset.link;

    // redirect to details page
    window.location.href = link;
  });
});
