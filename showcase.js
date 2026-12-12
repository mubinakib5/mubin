const stage = document.querySelector(".hero-showcase");
const progress = document.querySelector(".reading-progress");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const precisePointer = matchMedia("(hover: hover) and (pointer: fine)");
let scrollFrame = 0;
let pointerFrame = 0;

function updateScrollEffects() {
  scrollFrame = 0;
  const scrollRange = document.documentElement.scrollHeight - innerHeight;
  progress.style.setProperty("--reading-progress", scrollRange ? scrollY / scrollRange : 0);
  if (reducedMotion.matches) {
    stage.style.removeProperty("--parallax");
    return;
  }

  const bounds = stage.getBoundingClientRect();
  const distance = Math.min(scrollY, 560) * 0.11;
  stage.style.setProperty("--parallax", bounds.bottom > 0 ? `${distance}px` : "0px");
}

function scheduleScrollEffects() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollEffects);
}

function resetTilt() {
  cancelAnimationFrame(pointerFrame);
  stage.style.removeProperty("--scene-x");
  stage.style.removeProperty("--scene-y");
}

stage.addEventListener("pointermove", (event) => {
  if (!precisePointer.matches || reducedMotion.matches || event.pointerType === "touch") return;
  cancelAnimationFrame(pointerFrame);
  pointerFrame = requestAnimationFrame(() => {
    const bounds = stage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    stage.style.setProperty("--scene-x", `${(-y * 9).toFixed(2)}deg`);
    stage.style.setProperty("--scene-y", `${(x * 13).toFixed(2)}deg`);
  });
});
stage.addEventListener("pointerleave", resetTilt);
reducedMotion.addEventListener("change", () => {
  resetTilt();
  scheduleScrollEffects();
});
addEventListener("scroll", scheduleScrollEffects, { passive: true });
addEventListener("resize", scheduleScrollEffects);
addEventListener("load", scheduleScrollEffects);
scheduleScrollEffects();

const dialog = document.querySelector(".preview-dialog");
if (typeof dialog.showModal === "function") {
  const title = dialog.querySelector("h2");
  const image = dialog.querySelector("img");
  document.querySelectorAll("#build-work .project, .featured-projects .project").forEach((project) => {
    const original = project.querySelector(".project-visual img");
    const link = project.querySelector(".project-copy .text-link");
    const name = project.querySelector("h4").textContent.trim();
    const actions = document.createElement("div");
    actions.className = "project-actions";
    link.before(actions);
    actions.append(link);
    const preview = document.createElement("button");
    preview.type = "button";
    preview.className = "preview-button";
    preview.textContent = "Preview";
    preview.setAttribute("aria-label", `Preview ${name}`);
    preview.addEventListener("click", () => {
      title.textContent = name;
      image.src = original.currentSrc || original.src;
      image.alt = original.alt;
      dialog.showModal();
    });
    actions.append(preview);
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
