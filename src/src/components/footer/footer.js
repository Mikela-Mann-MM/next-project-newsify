import "../style.scss";   
import "./footer.scss";

const createNavBar = () => {
  const nav = document.createElement("nav");
  nav.className = "bottom-nav";

  nav.innerHTML = `
    <ul class="nav-menu">
      <li class="nav-item"><a href="#home"><i class="fa-solid fa-house"></i> Home</a></li>
      <li class="nav-item"><a href="#archive"><i class="icon--bookmark fa-regular fa-bookmark"></i> Archive</a></li>
      <li class="nav-item"><a href="#popular"><i class="fa-regular fa-star"></i> Popular</a></li>
      <li class="nav-item"><a href="#settings"><i class="fa-solid fa-gear"></i> Settings</a></li>
    </ul>
  `;

 // Tilføj active class baseret på current hash
 const updateActiveNav = () => {
  const currentHash = window.location.hash || "#home";
  const links = nav.querySelectorAll("a");

  links.forEach(link => {
    if (link.getAttribute("href") === currentHash) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
};

// Initial check
updateActiveNav();

// Opdater når hash ændres
window.addEventListener("hashchange", updateActiveNav);

return nav;
};

export default createNavBar;
