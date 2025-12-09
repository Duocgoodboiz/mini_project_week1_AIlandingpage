// BLOCK: INIT
document.addEventListener("DOMContentLoaded", () => {
  const mobileToggle = document.querySelector(".mobile-toggle");
  const navList = document.querySelector(".nav__list");
  const navLinks = document.querySelectorAll(".nav__link");
  const contactForm = document.getElementById("contactForm");
  // BLOCK: MOBILE MENU
  if (mobileToggle) {
    mobileToggle.addEventListener("click", () => {
      navList.classList.toggle("active");

      // Icon Toggle
      const icon = mobileToggle.querySelector("i");
      if (navList.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
      } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
      }
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navList.classList.contains("active")) {
        navList.classList.remove("active");
        const icon = mobileToggle.querySelector("i");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
      }
    });
  });
  // SMOOTH SCROLL
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // BLOCK: FORM SUBMIT MOCK
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      alert(
        "Thank you! We'll be in touch within 24 hours to schedule your AI consultation."
      );

      contactForm.reset();
    });
  }
});
