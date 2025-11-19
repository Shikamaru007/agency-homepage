// Basic interactivity: nav toggle, theme toggle, modal, book buttons
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("main-nav");
  const themeToggle = document.getElementById("theme-toggle");
  const modal = document.getElementById("contact-modal");
  const modalClose = document.getElementById("modal-close");
  const modalCancel = document.getElementById("modal-cancel");
  const openContact = document.getElementById("open-contact");
  const heroContact = document.getElementById("hero-contact");
  const bookBtns = document.querySelectorAll(".book-btn");
  const destInput = document.getElementById("dest-input");
  const yearSpan = document.getElementById("year");

  yearSpan.textContent = new Date().getFullYear();

  navToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  // Theme toggle (persist)
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved) root.setAttribute("data-theme", saved);
  themeToggle.addEventListener("click", () => {
    const cur = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", cur === "dark" ? "dark" : "");
    localStorage.setItem("theme", cur === "dark" ? "dark" : "");
  });

  function openModal(prefill) {
    if (prefill) destInput.value = prefill;
    modal.setAttribute("aria-hidden", "false");
  }
  function closeModal() {
    modal.setAttribute("aria-hidden", "true");
  }
  modalClose.addEventListener("click", closeModal);
  modalCancel.addEventListener("click", closeModal);
  openContact.addEventListener("click", (e) => {
    e.preventDefault();
    openModal("");
  });
  heroContact.addEventListener("click", () => openModal(""));

  bookBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const dest = btn.getAttribute("data-destination") || "";
      openModal(dest);
    });
  });

  // Simple form handler — just demo, no network
  document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = {
      destination: document.getElementById("dest-input").value,
      email: document.getElementById("email-input").value,
      message: document.getElementById("message-input").value,
    };
    // fake success
    closeModal();
    alert(
      "Thanks! We received your request for " +
        data.destination +
        ". We will email " +
        data.email +
        "."
    );
  });
});
