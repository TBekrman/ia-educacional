const menuButton = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(nav.classList.contains("open")));
  });
}

const filterInput = document.querySelector("[data-filter]");
if (filterInput) {
  const targets = document.querySelectorAll("[data-filter-item]");

  filterInput.addEventListener("input", () => {
    const query = filterInput.value.trim().toLowerCase();
    targets.forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(query) ? "" : "none";
    });
  });
}
