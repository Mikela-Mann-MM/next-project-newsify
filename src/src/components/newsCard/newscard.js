import "../style.scss";  
import './newsCard.scss';

import { saveToLocalStorage } from './localstorage.js';

import logo from '../img/newsify_logo.png';

export const createArticle = (article) => `
  <div class="article-wrapper" data-title="${article.title.toLowerCase()}">
    <div class="save-button"><i class="icon--bookmark fa-regular fa-bookmark"></i></div>
    <div class="delete-button"><i class="fa-solid fa-trash"></i></div>
    <div class="article swipeable">
      <div class="thumbnail" style="background-image: url('${article.image}')"></div>
      <div class="text">
        <h3>${article.title}</h3>
        <p>${article.abstract}</p>
      </div>
    </div>
  </div>
`;


export const createCategorySection = (category, articles) => `
  <section class="category" data-category="${category}">
    <div class="category-header">
      <span class="logo"><img src="${logo}" alt="Newsify logo" /><span>
      <span class="category-title">${category}</span>
      <button class="dropdown-toggle">▾</button>
    </div>
    <div class="articles visible">
      ${articles.map(createArticle).join('')}
    </div>
  </section>
`;


export const addDropdownFunctionality = () => {
  setTimeout(() => { // Vent til DOM'en er bygget færdig
    document.querySelectorAll(".dropdown-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const articles = btn.closest(".category").querySelector(".articles");
        articles.classList.toggle("visible");
      });
    });
  }, 0);
};

export const enableSwipeActions = () => {
  let startX;

  document.querySelectorAll('.swipeable').forEach(article => {
    const wrapper = article.closest('.article-wrapper');

    article.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    });

    article.addEventListener('touchmove', (e) => {
      const currentX = e.touches[0].clientX;
      const diffX = currentX - startX;
      article.style.transform = `translateX(${diffX}px)`;
    });

    article.addEventListener('touchend', (e) => {
      const endX = e.changedTouches[0].clientX;
      const diffX = endX - startX;

      if (diffX < -50) {
        article.style.transform = `translateX(-80px)`; // Show delete
      } else if (diffX > 50) {
        article.style.transform = `translateX(80px)`;  // Show save
      } else {
        article.style.transform = `translateX(0)`;     // Reset
      }
    });
  });

  // Delete action
  document.querySelectorAll('.delete-button').forEach(button => {
    button.addEventListener('click', () => {
      const wrapper = button.closest('.article-wrapper');
      wrapper.remove();
    });
  });

  // Save action
  document.querySelectorAll('.save-button').forEach(button => {
    button.addEventListener('click', () => {
      const wrapper = button.closest('.article-wrapper');
      const title = wrapper.dataset.title;
      const article = {
        title: wrapper.querySelector('h3').textContent,
        abstract: wrapper.querySelector('p').textContent,
        image: wrapper.querySelector('.thumbnail').style.backgroundImage.slice(5, -2)
      };
      saveToLocalStorage(title, article);
      wrapper.querySelector('.swipeable').style.transform = 'translateX(0)';
    });
  });
};

addDropdownFunctionality();
enableSwipeActions();

