/* ==========================================================================
   FutureTech Solutions - Interactive Behaviors
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Keep copyright year current
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Collapse mobile navbar automatically after selecting a nav link
  const navbarCollapseEl = document.getElementById("navbarContent");
  const navLinks = document.querySelectorAll("#navbarContent .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapseEl && navbarCollapseEl.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapseEl);
        bsCollapse.hide();
      }
    });
  });

  // 3. Pre-select matching service in Contact form when clicking a service button
  const serviceSelect = document.getElementById("serviceTopic");
  const serviceButtons = document.querySelectorAll(".service-select-btn");

  serviceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedService = button.getAttribute("data-service");
      if (serviceSelect && selectedService) {
        serviceSelect.value = selectedService;
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // 4. Validate and handle Contact inquiry form submission
  const contactForm = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");

  if (contactForm && formAlert) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        formAlert.className = "alert alert-danger mb-3";
        formAlert.textContent = "Please complete all required fields before submitting.";
        return;
      }

      const nameValue = document.getElementById("fullName")?.value.trim() || "there";
      const topicValue = serviceSelect?.value || "your inquiry";

      formAlert.className = "alert alert-success mb-3";
      formAlert.textContent = `Thank you, ${nameValue}! Your inquiry regarding "${topicValue}" has been recorded.`;

      contactForm.reset();
      contactForm.classList.remove("was-validated");
    });
  }
});