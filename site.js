const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const navigationLinks = [...navigation.querySelectorAll("a")];
const mobileLayout = window.matchMedia("(max-width: 790px)");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

function markCurrentSection() {
  const fragment = window.location.hash.slice(1);
  const parentSection = document.getElementById(fragment)?.closest("section[id]");
  const current = parentSection?.id || fragment || "inicio";

  for (const link of navigationLinks) {
    if (link.dataset.section === current) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") === "false");
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuToggle.focus();
  }
});

mobileLayout.addEventListener("change", () => setMenu(false));
window.addEventListener("hashchange", markCurrentSection);
markCurrentSection();
document.documentElement.classList.add("nav-ready");

const filters = document.querySelector(".blog-filters");
const filterButtons = [...filters.querySelectorAll("button")];
const posts = [...document.querySelectorAll(".post-card")];
const filterStatus = document.getElementById("filter-status");

filters.addEventListener("click", (event) => {
  const selected = event.target.closest("button[data-filter]");
  if (!selected) return;

  for (const button of filterButtons) {
    button.setAttribute("aria-pressed", String(button === selected));
  }

  const category = selected.dataset.filter;
  let visible = 0;
  for (const post of posts) {
    post.hidden = category !== "todos" && post.dataset.category !== category;
    if (!post.hidden) visible += 1;
  }

  filterStatus.textContent = visible === 1 ? "1 artigo encontrado." : `${visible} artigos encontrados.`;
});

filters.hidden = false;
