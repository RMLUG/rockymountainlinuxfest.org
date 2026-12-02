const navToggle = document.querySelector(".nav-toggle");

if (navToggle) {
  const navContainer = navToggle.closest(".nav-container");

  navToggle.addEventListener("click", () => {
    const isOpen = navContainer.classList.toggle("menu-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  navContainer.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navContainer.classList.remove("menu-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });

  navContainer.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      navContainer.classList.remove("menu-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation menu");
      navToggle.focus();
    }
  });
}
