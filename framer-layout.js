const menuToggle = document.querySelector(".framer-menu");
const navLinks = [...document.querySelectorAll(".framer-nav a")];
const shapes = document.querySelector(".framer-shapes");
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
const notes = [...document.querySelectorAll(".framer-notes p")];
const stack = document.querySelector(".stack-marquee");
const galleryLinks = [...document.querySelectorAll(".work-jumps a")];
const gallerySections = galleryLinks.map((link) => document.querySelector(link.hash));
const galleryMedia = document.querySelectorAll("#featured-work .bento-media, #build-work .bento-media, #design-work .bento-media");
const visibleMedia = new Set();
let scrollUpdate = 0;

function updateGallery() {
  const activationLine = innerWidth <= 620 ? 100 : 150;
  const activeIndex = gallerySections.findLastIndex((section) => section.getBoundingClientRect().top <= activationLine);
  galleryLinks.forEach((link, index) => {
    if (index === activeIndex) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });

  if (motionPreference.matches) return;

  const viewportHeight = document.documentElement.clientHeight;
  const offsets = [...visibleMedia].map((media) => {
    const bounds = media.getBoundingClientRect();
    const progress = (bounds.top + bounds.height / 2) / viewportHeight - 0.5;
    const limit = Math.min(bounds.height * 0.025, 13);
    return Math.max(-limit, Math.min(limit, progress * limit * 2));
  });
  [...visibleMedia].forEach((media, index) => {
    media.style.setProperty("--gallery-depth", `${offsets[index].toFixed(2)}px`);
  });
}

function updateFramerLayout() {
  scrollUpdate = 0;
  updateGallery();
  if (!motionPreference.matches) {
    shapes.style.setProperty("--framer-depth", `${Math.min(500, scrollY) * 0.12}px`);
  }
  notes.slice(0, -1).forEach((note, index) => {
    if (motionPreference.matches) {
      note.style.removeProperty("--note-scale");
      return;
    }
    const gap = notes[index + 1].getBoundingClientRect().top - note.getBoundingClientRect().top;
    const progress = 1 - Math.min(1, Math.max(0, gap / 260));
    note.style.setProperty("--note-scale", (1 - progress * 0.075).toFixed(3));
  });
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


if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    stack.classList.toggle("is-visible", entry.isIntersecting);
  }).observe(stack);

  const galleryObserver = new IntersectionObserver((entries) => {
    for (const {target, isIntersecting} of entries) {
      if (isIntersecting) visibleMedia.add(target);
      else visibleMedia.delete(target);
      target.classList.toggle("has-depth", isIntersecting);
    }
    scheduleFramerLayout();
  }, {rootMargin: "120px 0px"});
  galleryMedia.forEach((media) => {
    if (!media.closest("#cakes-concealed")) galleryObserver.observe(media);
  });
} else {
  stack.classList.add("is-visible");
}
