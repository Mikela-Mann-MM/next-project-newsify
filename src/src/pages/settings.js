/* import "../style.css"; 

import { createCategorySection, addDropdownFunctionality } from "../components/newsCard.js";
/* import { createSwitch } from "../components/switch.js"; 

const API_KEY = "DA93phz7dcAfhU8ortNFrrykbamp86lx";

export default async function settingsPage() {
  const fragment = document.createDocumentFragment();

  const mainElm = document.createElement("main");
  fragment.append(mainElm);

  const sections = ["europe", "health", "sports", "business", "travel"];
  for (const section of sections) {
    const articles = await fetchArticles(section);
    const html = articles.error
      ? createErrorMessage(`Could not fetch ${section} news. Please try again later.`)
      : createCategorySection(section.toUpperCase(), articles);
    mainElm.innerHTML += html;
  }

  // Gør dropdown-knapper interaktive
  addDropdownFunctionality();

  return fragment;
}

// Fetch artikler fra NYT API
const fetchArticles = async (section) => {

  try {
    const response = await fetch(`https://api.nytimes.com/svc/topstories/v2/${section}.json?api-key=${API_KEY}`);
    const data = await response.json();
    console.log(data)
    return data.results.map(article => {
      return {
      title: article.title,
      abstract: article.abstract,
      image: article.multimedia?.[0]?.url || "",
    }
  });
  } catch (error) {
    console.error("API-fejl:", error);
    return { error: true };
  }
};

// Vis fejlbesked
const createErrorMessage = (message) => `
  <div class="error-message">${message}</div>
`;

 */