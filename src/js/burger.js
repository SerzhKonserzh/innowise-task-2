const burgerEl = document.querySelector(".header__burger");
const burgerMenu = document.querySelector(".header__nav");

burgerEl.addEventListener('click', (e) => {
  burgerEl.classList.toggle("header__burger_active");
  burgerMenu.classList.toggle("header__nav_active");
  document.body.classList.toggle("no-scroll");
});