const cases = JSON.parse(document.querySelector("#case-data").textContent);
const slug = new URLSearchParams(location.search).get("project");
const project = Object.hasOwn(cases, slug) ? cases[slug] : null;

if (project) {
  document.title = `${project.title} | Abdullah Al Mubin`;
  document.querySelector("#case-role").textContent = project.role;
  document.querySelector("#case-title").textContent = project.title;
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
  for (const text of project.summary) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    document.querySelector("#case-summary").append(paragraph);
  }
  for (const { url, label } of project.links) {
    const link = document.createElement("a");
    link.className = "bento-details";
    link.href = url;
    link.textContent = label;
    document.querySelector("#case-links").append(link);
  }
  document.querySelector("#case-fallback").hidden = true;
  document.querySelector("#case-content").hidden = false;
}
