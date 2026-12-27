const sidebar = document.querySelector(".sidebar");
const mobileMenu = document.getElementById("mobileMenu");
const sideLinks = document.querySelectorAll(".side-nav a");

if (mobileMenu && sidebar) {
  mobileMenu.addEventListener("click", () => {
    const isOpen = mobileMenu.getAttribute("aria-expanded") === "true";
    mobileMenu.setAttribute("aria-expanded", String(!isOpen));
    sidebar.classList.toggle("open", !isOpen);
  });
  sideLinks.forEach((link) => link.addEventListener("click", () => {
    mobileMenu.setAttribute("aria-expanded", "false");
    sidebar.classList.remove("open");
  }));
}

const currentYear = new Date().getFullYear();
["year", "footerYear"].forEach((id) => {
  const node = document.getElementById(id);
  if (node) node.textContent = currentYear;
});

const sections = [...document.querySelectorAll("main section[id]")];
if ("IntersectionObserver" in window) {
  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sideLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    });
  }, { rootMargin: "-25% 0px -60% 0px" });
  sections.forEach((section) => activeObserver.observe(section));
}