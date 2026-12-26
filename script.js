(function () {
  "use strict";

  // Set current year in footer automatically
  var yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation toggle
  var menuToggle = document.querySelector(".menu-toggle");
  var primaryNav = document.getElementById("primary-nav");

  if (menuToggle && primaryNav) {
    var closeMenu = function () {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", function () {
      var isOpen = primaryNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // Enquiry form validation and feedback (static site)
  var form = document.getElementById("enquiry-form");
  var statusEl = document.getElementById("form-status");

  if (form && statusEl) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = form.elements.name.value.trim();
      var foundry = form.elements.foundry.value.trim();
      var contactInfo = form.elements.contactInfo.value.trim();

      statusEl.className = "form-status";

      if (!name || !foundry || !contactInfo) {
        statusEl.textContent = "Please fill in your name, foundry name, and phone or email.";
        statusEl.classList.add("is-error");
        return;
      }

      statusEl.textContent =
        "Thank you, " +
        name +
        ". Your enquiry for " +
        foundry +
        " is ready — please also reach us directly at [phone number] or [email address] until form delivery is connected.";
      statusEl.classList.add("is-success");
      form.reset();
    });
  }
})();
