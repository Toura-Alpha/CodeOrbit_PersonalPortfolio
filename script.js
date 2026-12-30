"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initScrollReveal();
  initActiveNavHighlight();
  initContactForm();
  initFooterYear();
});

function initThemeToggle() {
  const THEME_STORAGE_KEY = "codeorbit_portfolio_theme";
  const rootElement = document.documentElement;
  const toggleButton = document.getElementById("theme-toggle");

  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
  applyTheme(initialTheme);

  if (!toggleButton) return;

  toggleButton.addEventListener("click", () => {
    const currentTheme = rootElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  });

  function applyTheme(theme) {
    rootElement.setAttribute("data-theme", theme);
    if (!toggleButton) return;

    const isLight = theme === "light";
    toggleButton.setAttribute("aria-pressed", String(isLight));
    toggleButton.setAttribute(
      "aria-label",
      isLight ? "Switch to dark mode" : "Switch to light mode"
    );
  }
}

function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const links = document.querySelectorAll(".nav-link");

  if (!hamburger || !navLinks) return;

  function setMenuOpen(isOpen) {
    navLinks.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  }

  hamburger.addEventListener("click", () => {
    setMenuOpen(!navLinks.classList.contains("open"));
  });

  links.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      setMenuOpen(false);
      hamburger.focus();
    }
  });

  document.addEventListener("click", (event) => {
    const clickedInsideNav = navLinks.contains(event.target) || hamburger.contains(event.target);
    if (!clickedInsideNav && navLinks.classList.contains("open")) {
      setMenuOpen(false);
    }
  });
}

function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

function initActiveNavHighlight() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) return;

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
        });
      });
    },
    {
      rootMargin: "-40% 0px -50% 0px",
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");

  const nameError = document.getElementById("error-name");
  const emailError = document.getElementById("error-email");
  const messageError = document.getElementById("error-message");

  if (!form || !nameInput || !emailInput || !messageInput) return;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  [
    [nameInput, nameError],
    [emailInput, emailError],
    [messageInput, messageError],
  ].forEach(([input, errorEl]) => {
    input.addEventListener("input", () => {
      input.classList.remove("invalid");
      if (errorEl) errorEl.textContent = "";
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const messageValue = messageInput.value.trim();

    let isValid = true;

    if (nameValue.length < 2) {
      setFieldError(nameInput, nameError, "Please enter your name (at least 2 characters).");
      isValid = false;
    }

    if (!emailPattern.test(emailValue)) {
      setFieldError(emailInput, emailError, "Please enter a valid email address.");
      isValid = false;
    }

    if (messageValue.length < 10) {
      setFieldError(
        messageInput,
        messageError,
        "Please enter a message of at least 10 characters."
      );
      isValid = false;
    }

    if (!isValid) {
      showToast("Please fix the highlighted fields before sending.", "error");
      return;
    }

    showToast(`Thanks, ${nameValue}! Your message has been received.`, "success");
    form.reset();
  });

  function setFieldError(inputEl, errorEl, message) {
    inputEl.classList.add("invalid");
    if (errorEl) errorEl.textContent = message;
  }
}

let toastTimeoutId = null;

function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");
  const toastIcon = document.getElementById("toast-icon");
  const toastClose = document.getElementById("toast-close");

  if (!toast || !toastMessage || !toastIcon) return;

  if (toastTimeoutId) {
    clearTimeout(toastTimeoutId);
  }

  toastMessage.textContent = message;
  toast.classList.toggle("toast-error", type === "error");
  toastIcon.textContent = type === "error" ? "!" : "✓";

  toast.hidden = false;
  void toast.offsetWidth; // Force reflow so the slide-in transition triggers
  toast.classList.add("show");

  const hideToast = () => {
    toast.classList.remove("show");
    toastTimeoutId = setTimeout(() => {
      toast.hidden = true;
    }, 250);
  };

  if (toastClose) {
    toastClose.onclick = hideToast;
  }

  toastTimeoutId = setTimeout(hideToast, 4500);
}

function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
