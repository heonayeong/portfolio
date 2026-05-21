(function () {
  "use strict";

  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav__link");
  const contactForm = document.getElementById("contactForm");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Scroll: header style & active nav */
  function onScroll() {
    if (header) {
      header.classList.toggle("header--scrolled", window.scrollY > 24);
    }
    updateActiveNav();
  }

  function updateActiveNav() {
    const sections = ["hero", "projects", "contact"];
    let current = sections[0];

    sections.forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top <= 120) current = id;
    });

    navLinks.forEach(function (link) {
      const href = link.getAttribute("href");
      link.classList.toggle("nav__link--active", href === "#" + current);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile nav */
  function closeNav() {
    navMenu.classList.remove("nav--open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "메뉴 열기");
  }

  function openNav() {
    navMenu.classList.add("nav--open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "메뉴 닫기");
  }

  navToggle.addEventListener("click", function () {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    if (isOpen) closeNav();
    else openNav();
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("click", function (e) {
    if (
      navMenu.classList.contains("nav--open") &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      closeNav();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) closeNav();
  });

  /* Contact form validation */
  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("nameError"),
      validate: function (v) {
        if (!v.trim()) return "이름을 입력해 주세요.";
        if (v.trim().length < 2) return "이름은 2자 이상이어야 합니다.";
        return "";
      },
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("emailError"),
      validate: function (v) {
        if (!v.trim()) return "이메일을 입력해 주세요.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())) {
          return "올바른 이메일 형식이 아닙니다.";
        }
        return "";
      },
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("messageError"),
      validate: function (v) {
        if (!v.trim()) return "메시지를 입력해 주세요.";
        if (v.trim().length < 10) return "메시지는 10자 이상이어야 합니다.";
        return "";
      },
    },
  };

  function setFieldError(key, message) {
    const f = fields[key];
    if (!f.input || !f.error) return;
    f.error.textContent = message;
    f.input.classList.toggle("form-input--invalid", Boolean(message));
    f.input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  Object.keys(fields).forEach(function (key) {
    const f = fields[key];
    if (!f.input) return;
    f.input.addEventListener("input", function () {
      setFieldError(key, "");
    });
    f.input.addEventListener("blur", function () {
      const msg = f.validate(f.input.value);
      if (msg) setFieldError(key, msg);
    });
  });

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const successEl = document.getElementById("formSuccess");
    let valid = true;

    Object.keys(fields).forEach(function (key) {
      const f = fields[key];
      const msg = f.validate(f.input.value);
      setFieldError(key, msg);
      if (msg) valid = false;
    });

    if (!valid) {
      const firstInvalid = contactForm.querySelector(".form-input--invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    contactForm.reset();
    Object.keys(fields).forEach(function (key) {
      setFieldError(key, "");
    });

    if (successEl) {
      successEl.hidden = false;
      setTimeout(function () {
        successEl.hidden = true;
      }, 5000);
    }
  });
})();
