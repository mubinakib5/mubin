const cases = JSON.parse(document.querySelector("#case-data").textContent);
const slug = new URLSearchParams(location.search).get("project");
const project = Object.hasOwn(cases, slug) ? cases[slug] : null;

if (project) {
  document.title = `${project.title} | Abdullah Al Mubin`;
  document.querySelector("#case-role").textContent = project.role;
  document.querySelector("#case-title").textContent = project.title;
  document.querySelector("#case-lead").textContent = project.lead;
  const image = document.querySelector("#case-image");
  image.src = `../${project.image}`;
  image.alt = project.alt;
  const tools = document.querySelector("#case-tools");
  for (const name of project.tags) {
    const tag = document.createElement("li");
    tag.textContent = name;
    tools.append(tag);
  }
  tools.hidden = !project.tags.length;
  const narrative = document.querySelector("#case-narrative");
  for (const [heading, text] of project.sections) {
    const section = document.createElement("section");
    const title = document.createElement("h2");
    title.textContent = heading;
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    section.append(title, paragraph);
    narrative.append(section);
  }
  if (project.secondary) {
    const figure = document.querySelector("#case-secondary");
    const supportingImage = figure.querySelector("img");
    supportingImage.src = `../${project.secondary.image}`;
    supportingImage.alt = project.secondary.alt;
    figure.hidden = false;
  }
  const links = document.querySelector("#case-links");
  links.hidden = !project.links.length;
  for (const { url, label } of project.links) {
    const link = document.createElement("a");
    link.className = "bento-details";
    link.href = url;
    link.textContent = label;
    links.append(link);
  }
  document.querySelector("#case-return").setAttribute("href", `../#${slug}`);
  document.querySelector("#case-fallback").hidden = true;
  document.querySelector("#case-content").hidden = false;
}
