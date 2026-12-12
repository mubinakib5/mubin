const menuToggle = document.querySelector(".framer-menu");
const navLinks = [...document.querySelectorAll(".framer-nav a")];
const shapes = document.querySelector(".framer-shapes");
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
let scrollUpdate = 0;

function updateFramerLayout() {
  scrollUpdate = 0;
  if (!motionPreference.matches) {
    shapes.style.setProperty("--framer-depth", `${Math.min(500, scrollY) * 0.12}px`);
  }
  let current = navLinks[0];
  for (const link of navLinks) {
    if (document.querySelector(link.hash).getBoundingClientRect().top <= 140) {
      current = link;
    }
  }
  navLinks.forEach((link) => {
    if (link === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function scheduleFramerLayout() {
  if (!scrollUpdate) scrollUpdate = requestAnimationFrame(updateFramerLayout);
}

menuToggle.hidden = false;
menuToggle.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", String(menuToggle.getAttribute("aria-expanded") !== "true"));
});
navLinks.forEach((link) => link.addEventListener("click", () => menuToggle.setAttribute("aria-expanded", "false")));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.focus();
  }
});
addEventListener("scroll", scheduleFramerLayout, { passive: true });
addEventListener("resize", scheduleFramerLayout);
motionPreference.addEventListener("change", scheduleFramerLayout);
scheduleFramerLayout();
