import "../style.scss"; 

import { createCategorySection, addDropdownFunctionality } from "../components/newsCard.js";
import { initSearchBar } from "../components/searchbar/searchbar.js";
import { transition, showLoader, hideLoader } from '../utilities/transition.js';
import { getMostPopular } from "../utilities/new-york-times-api.js";

const API_KEY = "DA93phz7dcAfhU8ortNFrrykbamp86lx";

// Fetch articles from the top stories API for a specific section
const fetchArticles = async (section) => {
  try {
    const response = await fetch(`https://api.nytimes.com/svc/topstories/v2/${section}.json?api-key=${API_KEY}`);
    const data = await response.json();
    
    // Kontroller om data.results eksisterer og er et array
    if (!data.results || !Array.isArray(data.results)) {
      console.error(`Ingen resultater fundet for ${section}`);
      return { section, error: true, message: `Ingen resultater fundet for ${section}` };
    }
    
    return {
      section,
      articles: data.results.map(article => ({
        title: article.title,
        abstract: article.abstract,
        image: article.multimedia?.[0]?.url || "",
      }))
    };
  } catch (error) {
    console.error(`API-fejl for ${section}:`, error);
    return { section, error: true, message: error.message };
  }
};

// Create an error message element
const createErrorMessage = (message) => `
  <div class="error-message">${message}</div>
`;

// Add event listeners to the newly created elements
function initializeEventListeners() {
  // Add click event listeners to bookmark buttons
  document.querySelectorAll('.save-button').forEach(button => {
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      // Toggle bookmark icon
      const icon = button.querySelector('i');
      icon.classList.toggle('fa-regular');
      icon.classList.toggle('fa-solid');
    });
  });
  
  // Initialize search functionality
  initSearchBar();
  
  // Add dropdown functionality to category sections
  addDropdownFunctionality();
}

export default async function loadHomeScreen() {
  showLoader(); // Show loader before starting fetch
  
  // Find main-elementet
  const mainElm = document.querySelector("main");
  
  // Vi forventer nu at main-elementet er tilføjet til DOM i renderPage funktionen
  if (!mainElm) {
    console.error("Main-element ikke fundet i DOM - men det burde være der!");
    hideLoader();
    return;
  }
  
  try {
    // Lad os prøve med nogle andre sektioner, da sports ser ud til at have problemer
    const sections = ["health", "technology", "travel"];
    
    // Use Promise.all to make all API calls in parallel
    const results = await Promise.all(
      sections.map(section => fetchArticles(section))
    );
    
    // Create HTML content for each section
    let htmlContent = '';
    
    // For each result, create and add the relevant section to the HTML content
    results.forEach(result => {
      if (result.error) {
        htmlContent += createErrorMessage(`Kunne ikke hente ${result.section} nyheder. ${result.message || ''}`);
      } else {
        htmlContent += createCategorySection(result.section.toUpperCase(), result.articles);
      }
    });
    
    // Hvis vi ikke har noget indhold, tilføj en fallback-besked
    if (!htmlContent) {
      htmlContent = createErrorMessage("Ingen nyheder kunne hentes på nuværende tidspunkt. Prøv igen senere.");
    }
    
    // Try to fetch most popular articles if needed
    // Uncomment the following if you want to include most popular articles
    
    try {
      const popularArticles = await getMostPopular();
      if (popularArticles && popularArticles.length) {
        htmlContent += createCategorySection("MOST POPULAR", popularArticles);
      }
    } catch (error) {
      console.error("Failed to fetch popular articles:", error);
      htmlContent += createErrorMessage("Could not fetch popular articles.");
    }
    
    
    // Insert the combined HTML content
    mainElm.innerHTML = htmlContent;
    
    // Add event listeners to the new elements
    initializeEventListeners();
    
  } catch (error) {
    console.error("General error:", error);
    if (mainElm) {
      mainElm.innerHTML = createErrorMessage("Der opstod en fejl under indlæsning af indhold.");
    }
  } finally {
    hideLoader(); // Hide loader when we're done
  }
} 

  