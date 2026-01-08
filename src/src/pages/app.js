/* const API_KEY = 'DA93phz7dcAfhU8ortNFrrykbamp86lx';
const app = document.getElementById("app");

const createHeader = () => `
  <header class="header">
    <div class="logo"><img src"./newsify_logo.png"><span>Newsify</span></div>
    <input id="searchInput" class="search" type="text" placeholder="Search news" />
  </header>
`;

const createCategorySection = (category, articles) => `
  <section class="category" data-category="${category}">
    <div class="category-header">
      <span class="category-logo">🟢</span>
      <span class="category-title">${category}</span>
      <button class="dropdown-toggle">▾</button>
    </div>
    <div class="articles visible">
      ${articles.map(createArticle).join('')}
    </div>
  </section>
`;

const createArticle = (article) => `
  <div class="article" data-title="${article.title.toLowerCase()}">
    <div class="thumbnail" style="background-image: url('${article.image}')"></div>
    <div class="text">
      <h3>${article.title}</h3>
      <p>${article.abstract}</p>
    </div>
    <div class="bookmark">🔖</div>
  </div>
`;

const createNavBar = () => `
  <nav class="bottom-nav">
    <div class="nav-item active">🏠<span>Hjem</span></div>
    <div class="nav-item">🔖<span>Arkiv</span></div>
    <div class="nav-item">⭐<span>Populært</span></div>
    <div class="nav-item">⚙️<span>Indstillinger</span></div>
  </nav>
`;

const createErrorMessage = (message) => `
  <div class="error-message">${message}</div>
`;

const fetchArticles = async (section) => {
  try {
    const response = await fetch(`https://api.nytimes.com/svc/topstories/v2/${section}.json?api-key=${API_KEY}`);
    const data = await response.json();
    return data.results.map(article => ({
      title: article.title,
      abstract: article.abstract,
      image: article.multimedia?.[0]?.url || '',
    }));
  } catch (error) {
    console.error('API-fejl:', error);
    return { error: true };
  }
};

const renderApp = async () => {
  app.innerHTML = createHeader();
  const sections = ['health', 'sports', 'travel'];

  for (const section of sections) {
    const result = await fetchArticles(section);
    if (result.error) {
      app.innerHTML += createErrorMessage(`Kunne ikke hente ${section} nyheder. Prøv igen senere.`);
    } else {
      app.innerHTML += createCategorySection(section.toUpperCase(), result);
    }
  }

  app.innerHTML += createNavBar();
  addInteractivity();
};

const addInteractivity = () => {
  // Dropdown toggle
  document.querySelectorAll('.dropdown-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const articles = btn.closest('.category').querySelector('.articles');
      articles.classList.toggle('visible');
    });
  });

  // Søgning
  const input = document.getElementById('searchInput');
  input.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    document.querySelectorAll('.article').forEach(article => {
      const title = article.dataset.title;
      article.style.display = title.includes(searchTerm) ? 'flex' : 'none';
    });
  });
};

renderApp();
 */