
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    const aberto = navLinks.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", aberto);
    menuToggle.innerHTML = aberto ? "&times;" : "&#9776;";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.innerHTML = "&#9776;";
    });
  });
}

