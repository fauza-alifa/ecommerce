let menu = document.getElementById("menu");
let navbar = document.getElementById("navbar");
let closeNav = document.getElementById("close-nav");
let purchase = document.getElementById("purchase");
let closePurchase = document.getElementById("close-purchase");

menu.addEventListener("click", (e) => {
  e.preventDefault();
  navbar.classList.remove("hidden");
  setTimeout(() => {
    navbar.classList.remove("-translate-y-full");
  }, 10);
});

closeNav.addEventListener("click", (e) => {
  e.preventDefault();
  navbar.classList.add("-translate-y-full");
  setTimeout(() => {
    navbar.classList.add("hidden");
  }, 500);
});

closePurchase.addEventListener("click", (e) => {
  e.preventDefault();
  purchase.classList.add("hidden");
});
