const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const links = [...navLinks.querySelectorAll("a")];

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

links.forEach((link) =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  })
);

const sections = document.querySelectorAll("section");
const highlightLink = (id) => {
  links.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("active", isActive);
  });
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
        highlightLink(entry.target.id);
      }
    });
  },
  { threshold: [0.5] }
);

sections.forEach((section) => observer.observe(section));

const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  statusEl.textContent = "正在发送...";
  form.classList.add("is-submitting");

  setTimeout(() => {
    statusEl.textContent = "已收到！我们将尽快与您联系。";
    form.reset();
    form.classList.remove("is-submitting");
  }, 800);
});
