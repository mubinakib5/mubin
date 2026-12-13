const menuToggle = document.querySelector(".framer-menu");
const navLinks = [...document.querySelectorAll(".framer-nav a")];
const hero = document.querySelector(".framer-hero");
const shapes = document.querySelector(".framer-shapes");
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
const stack = document.querySelector(".stack-marquee");
const galleryMedia = document.querySelectorAll("#featured-work .bento-media, #build-work .bento-media, #design-work .bento-media");
const visibleMedia = new Set();
let scrollUpdate = 0;

function updateGallery() {
  if (motionPreference.matches) return;

  const viewportHeight = document.documentElement.clientHeight;
  const offsets = [...visibleMedia].map((media) => {
    const bounds = media.getBoundingClientRect();
    const progress = (bounds.top + bounds.height / 2) / viewportHeight - 0.5;
    const limit = Math.min(bounds.height * 0.014, 8);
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

const mobileNav = matchMedia("(max-width: 700px)");
const nav = document.querySelector("#site-navigation");
const header = document.querySelector(".framer-header");
function setMenuOpen(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  nav.inert = mobileNav.matches && !open;
}
function menuIsOpen() {
  return menuToggle.getAttribute("aria-expanded") === "true";
}
menuToggle.hidden = false;
setMenuOpen(false);
mobileNav.addEventListener("change", () => setMenuOpen(false));
menuToggle.addEventListener("click", () => setMenuOpen(!menuIsOpen()));
navLinks.forEach((link) => link.addEventListener("click", (event) => {
  if (!mobileNav.matches) return;
  if (event.detail === 0) menuToggle.focus();
  setMenuOpen(false);
}));
document.addEventListener("pointerdown", (event) => {
  if (menuIsOpen() && !header.contains(event.target)) setMenuOpen(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuIsOpen()) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});
addEventListener("scroll", scheduleFramerLayout, { passive: true });
addEventListener("resize", scheduleFramerLayout);
motionPreference.addEventListener("change", scheduleFramerLayout);
scheduleFramerLayout();


if ("IntersectionObserver" in window) {
  const motionObserver = new IntersectionObserver((entries) => {
    for (const {target, isIntersecting} of entries) {
      target.classList.toggle("is-visible", isIntersecting);
    }
  });
  motionObserver.observe(hero);
  motionObserver.observe(stack);

  const entranceObserver = new IntersectionObserver((entries, observer) => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      if (!motionPreference.matches) target.classList.add("has-entered-view");
      observer.unobserve(target);
    }
  }, {rootMargin: "0px 0px -24px", threshold: 0.08});
  document.querySelectorAll(".framer-notes p, .section-heading, .bento-section > h3, .bento-card, .testimonial-grid, .campaign-header, .experience-row, .contact-intro, .contact-form").forEach((item) => entranceObserver.observe(item));

  const galleryObserver = new IntersectionObserver((entries) => {
    for (const {target, isIntersecting} of entries) {
      if (isIntersecting) visibleMedia.add(target);
      else visibleMedia.delete(target);
      target.classList.toggle("has-depth", isIntersecting);
    }
    scheduleFramerLayout();
  }, {rootMargin: "120px 0px"});
  galleryMedia.forEach((media) => galleryObserver.observe(media));
} else {
  hero.classList.add("is-visible");
  stack.classList.add("is-visible");
}

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector("[data-carousel-track]");
  const controls = carousel.querySelector("[data-carousel-controls]");
  const slides = [...track.children];
  const buttons = [...controls.querySelectorAll("button")];
  const count = controls.querySelector(".carousel-count");
  let activeSlide = 0;

  function updateCarousel() {
    activeSlide = Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
    const label = `${activeSlide + 1} / ${slides.length}`;
    if (count.textContent !== label) count.textContent = label;
    buttons[0].setAttribute("aria-disabled", String(activeSlide === 0));
    buttons[1].setAttribute("aria-disabled", String(activeSlide === slides.length - 1));
  }

  function showSlide(index) {
    const target = slides[Math.max(0, Math.min(slides.length - 1, index))];
    track.scrollTo({left: target.offsetLeft, behavior: motionPreference.matches ? "instant" : "smooth"});
  }

  buttons.forEach((button) => button.addEventListener("click", () => {
    showSlide(activeSlide + Number(button.dataset.slideStep));
  }));
  track.addEventListener("scroll", updateCarousel, {passive: true});
  track.addEventListener("keydown", (event) => {
    const destinations = {ArrowLeft: activeSlide - 1, ArrowRight: activeSlide + 1, Home: 0, End: slides.length - 1};
    if (Object.hasOwn(destinations, event.key)) {
      event.preventDefault();
      showSlide(destinations[event.key]);
    }
  });
  updateCarousel();
  controls.hidden = false;
});
