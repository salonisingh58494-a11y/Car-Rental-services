// MENU TOGGLE
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.onclick = () => {
  menu.style.display = menu.style.display === "block" ? "none" : "block";
};
const bookNowBtn = document.getElementById("bookNowBtn");
const confirmOverlay = document.getElementById("confirmOverlay");
const closeConfirm = document.getElementById("closeConfirm");

bookNowBtn.addEventListener("click", () => {
  confirmOverlay.style.display = "flex";
});

closeConfirm.addEventListener("click", () => {
  confirmOverlay.style.display = "none";
});
