// MENU TOGGLE
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.onclick = () => {
  menu.style.display = menu.style.display === "block" ? "none" : "block";
};
const bookNowBtn = document.getElementById("bookNowBtn");
const paymentOverlay = document.getElementById("paymentOverlay");
const closePayment = document.getElementById("closePayment");
const payBtn = document.getElementById("payBtn");
const submitBtn = document.getElementById("submitBtn");

bookNowBtn.onclick = () => {
  paymentOverlay.style.display = "flex";
};

closePayment.onclick = () => {
  paymentOverlay.style.display = "none";
};

payBtn.onclick = () => {
  payBtn.style.display = "none";
  submitBtn.style.display = "block";
};
