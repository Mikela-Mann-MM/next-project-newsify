/* import "../style.scss";   
import "./onboarding.scss";

import imgLogin from '../img/onboarding_login.png';
import imgNewsfeed from '../img/onboarding_newsfeed.png';
import imgSettings from '../img/onboarding_settings.png';

import { transition, showLoader, hideLoader } from '../utilities/transition.js';
import loadHomeScreen from './home.js';
import loadLoginScreen from "./login.js";


const loadOnboarding = () => {

  const container = document.createElement('div');

  container.innerHTML = `
      <div class="onboarding">
        <!-- Slide 1 -->
        <div class="slide active">
        <img src="${imgLogin}" alt="Login preview" />
          <h1 class="heading">Stay Connected, Everywhere, Anytime</h1>
          <p class="subheading">
            Welcome to Newsify, your ultimate destination for breaking news,
            exclusive stories, and tailored content.
          </p>
        </div>
  
        <!-- Slide 2 -->
        <div class="slide">
        <img src="${imgNewsfeed}" alt="News preview" class="mockup" />
          <h1 class="heading">Become a Savvy Global Citizen.</h1>
          <p class="subheading">
            Discover tailored news that aligns with your interests and preferences.
            Your personalized news journey awaits!
          </p>
        </div>

        <!-- Slide 3 -->
        <div class="slide">
          <img src="${imgSettings}" alt="Settings preview" class="mockup" />
          <h1 class="heading">Customize Your News Experience</h1>
          <p class="subheading">
            Set up your preferences to get news that matters most to you.
          </p>
        </div>

  
        <!-- Indicator dots -->
        <div class="indicators">
          <span class="indicator active"></span>
          <span class="indicator"></span>
          <span class="indicator"></span>
        </div>
  
        <!-- Buttons -->
        <div class="button-group">
          <button class="skip-btn">Skip</button>
          <button class="continue-btn">Continue</button>
        </div>
      </div>
    `;
  
    const slides = document.querySelectorAll(".slide");
    const indicators = document.querySelectorAll(".indicator");
    const continueBtn = document.querySelector(".continue-btn");
    const skipBtn = document.querySelector(".skip-btn");
  
    let currentSlide = 0;
  
    const showSlide = (index) => {
      slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
        indicators[i].classList.toggle("active", i === index);
      });
    };
  
    continueBtn.addEventListener("click", () => {
      if (currentSlide < slides.length - 1) {
        currentSlide++;
        showSlide(currentSlide);
      } else {
        location.href = '#login'; // TODO
    });
  
    skipBtn.addEventListener("click", async () => {
      showLoader(); // Vis spinner
      await new Promise(resolve => setTimeout(resolve, 1000)); // Fake ventetid på 1 sekund
      hideLoader(); // Fjern spinner
      transition(loadHomeScreen, "slide"); // Skift skærm
    });
  
    showSlide(currentSlide);

    return container;
  }

  export default loadOnboarding;
 
 */