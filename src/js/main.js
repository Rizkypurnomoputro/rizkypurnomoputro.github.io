// Mark that JavaScript is running (cards stay visible if this file fails to load)
document.documentElement.classList.add("js");

// Typing effect
const textElement = document.getElementById("text");
const roleText = "FRONT-END DEVELOPER";
const speed = 70;

function typeEffect(element, message, index = 0) {
  if (index < message.length) {
    element.textContent += message.charAt(index);
    setTimeout(() => typeEffect(element, message, index + 1), speed);
  }
}
setTimeout(() => typeEffect(textElement, roleText), 500);

// Dark / light theme
const root = document.documentElement;
const toggle = document.getElementById("themeToggle");

function setTheme(theme) {
  root.dataset.theme = theme;
  toggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
  );
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {}
}

let saved = null;
try {
  saved = localStorage.getItem("theme");
} catch (e) {}
setTheme(
  saved ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
);
toggle.addEventListener("click", () =>
  setTheme(root.dataset.theme === "dark" ? "light" : "dark"),
);

// Scroll progress bar + back-to-top button
const progress = document.getElementById("progress");
const toTop = document.getElementById("toTop");

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  toTop.classList.toggle("show", scrollY > 500);
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
toTop.addEventListener("click", () => scrollTo({ top: 0 }));

// Highlight the current section in the navbar
const links = document.querySelectorAll("[data-link]");
const sectionIds = [
  "top",
  "about",
  "skills",
  "education",
  "myProjects",
  "contact",
];
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((a) =>
          a.classList.toggle("active", a.dataset.link === entry.target.id),
        );
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" },
);
sectionIds.forEach((id) => {
  const el = document.getElementById(id);
  if (el) navObserver.observe(el);
});

// Reveal project cards as they scroll into view
const cards = document.querySelectorAll(".project-card");
const cardObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        cardObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 },
);
cards.forEach((card, i) => {
  card.style.transitionDelay = i * 80 + "ms";
  cardObserver.observe(card);
});

// Project filter
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filter")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    cards.forEach((card) => {
      const show =
        btn.dataset.filter === "all" ||
        card.dataset.status === btn.dataset.filter;
      card.classList.toggle("hidden", !show);
      if (show) card.classList.add("visible");
    });
  });
});

// Contact form: opens the visitor's email app with the message filled in
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = encodeURIComponent(
    "Portfolio message from " + data.get("name"),
  );
  const body = encodeURIComponent(data.get("message"));
  location.href = "mailto:YOUR_EMAIL?subject=" + subject + "&body=" + body;
});

document.getElementById("year").textContent = new Date().getFullYear();
