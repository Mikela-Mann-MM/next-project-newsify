import "./style.scss";  
import './header.scss';


export const createSearchBar = () => `
  <input id="searchInput" class="search" type="text" placeholder="Search news" />
`;

export const initSearchBar = () => {
  const input = document.getElementById('searchInput');
  if (!input) return;

  const articles = document.querySelectorAll('.article');

  input.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();

    articles.forEach(article => {
      const title = article.dataset.title || "";
      const text = article.querySelector('p')?.textContent.toLowerCase() || "";
      const match = title.includes(searchTerm) || text.includes(searchTerm);
      article.style.display = match ? 'flex' : 'none';
    });
  });
};
