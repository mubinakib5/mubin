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
