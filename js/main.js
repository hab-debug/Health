ScrollReveal({
  distance: "60px",
  duration: 1500,
  delay: 200,
  easing: "ease-in-out",
  reset: false
});
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show-menu");
  });
}
const navLinks = document.querySelectorAll(".nav__link");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
});

ScrollReveal().reveal(".hero__tag", { delay: 200 });
ScrollReveal().reveal(".hero__title", { delay: 400 });
ScrollReveal().reveal(".hero__description", { delay: 600 });
ScrollReveal().reveal(".hero__actions", { delay: 800 });

ScrollReveal().reveal(".hero__image", {
  delay: 1000,
  origin: "right"
});

ScrollReveal().reveal(".section__header", {
  delay: 200,
  origin: "top"
});

ScrollReveal().reveal(".service__card", {
  interval: 200,
  origin: "bottom"
});

ScrollReveal().reveal(".doctor__card", {
  interval: 200,
  origin: "bottom"
});
ScrollReveal().reveal(".appointment__content", {
  origin: "left",
  delay: 300
});

ScrollReveal().reveal(".appointment__form", {
  origin: "right",
  delay: 500
});

ScrollReveal().reveal(".testimonial__card", {
  interval: 200,
  origin: "bottom"
});
ScrollReveal().reveal(".contact__info", {
  origin: "left",
  delay: 300
});

ScrollReveal().reveal(".contact__form", {
  origin: "right",
  delay: 500
});
