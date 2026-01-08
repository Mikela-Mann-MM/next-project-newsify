/* import "./splash.scss"; 

import logo from '../img/newsify_logo.png';
import loadOnboarding from './onboarding.js';
import { transition } from '../utilities/transition.js';


const loadSplash = () => {
  document.body.innerHTML = `
    <div id="splash-screen">
      <div class="splash-inner">
      <div class="splash-logo"><img src="${logo}" alt="Newsify logo" /></div>
      <h1 class="splash-title">Newsify</h1>
        <!-- <div class="loader"></div> -->
      </div>
    </div>
    <div id="app" style="display: none;"></div>
  `;

 /*  const splash = document.getElementById("splash-screen");
  const app = document.getElementById("app-content"); måske slettes?

  // skift til onboarding efter timeout
  setTimeout(() => {
    transition(loadOnboarding, "fade");
  }, 2000);
}

export default loadSplash;
 */
