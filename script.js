const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
const projects = Array.from(document.querySelectorAll(".gcard[data-category]"));

function applyFilter(filter) {
  for (const project of projects) {
    const categories = project.dataset.category.split(" ");
    const visible = filter === "all" || categories.includes(filter);
    project.hidden = !visible;
  }

  for (const button of filterButtons) {
    const active = button.dataset.filter === filter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  }
}

for (const button of filterButtons) {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
}

for (const opener of document.querySelectorAll("[data-open]")) {
  opener.addEventListener("click", () => {
    const dialog = document.getElementById(opener.dataset.open);
    if (dialog) dialog.showModal();
  });
}

for (const dialog of document.querySelectorAll("dialog.detail")) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  const closer = dialog.querySelector("[data-close]");
  if (closer) closer.addEventListener("click", () => dialog.close());
}

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (const video of document.querySelectorAll("video[autoplay]")) {
    video.autoplay = false;
    video.controls = true;
    video.pause();
  }
}
