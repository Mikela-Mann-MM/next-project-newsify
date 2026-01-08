import "/style.scss";

/* import loadSplash from "./pages/splash.js"; */
/* import loadLoginScreen from "./pages/login.js";
import loadOnboarding from "./pages/onboarding.js"; */

import homePage from "./pages/home.js";
/* import archivePage from "./pages/archive.js";
import popularPage from "./pages/popular.js";
import settingsPage from "./pages/settings.js"; */

import header from "./components/header/header.js";
import footer from "./components/footer/footer.js";

/* import { fetchPopularData } from './utilities/fetch-popular.js';
import { fetchLatestNews } from './utilities/fetch-home.js'; */

const app = document.querySelector("#app");
const mainElm = document.createElement("main");
app.append(mainElm); 

function renderRoute(route) {
  switch (route) {
    case "#archive":
      app.append(header(window.location.hash));
      mainElm.innerHTML = "";
      mainElm.append(archivePage());
      app.append(mainElm);
      app.append(footer());
      break;

    case "#popular":
      app.append(header(window.location.hash));
      mainElm.innerHTML = "";
      mainElm.append(popularPage());
      app.append(mainElm);
      app.append(footer());
      break;

    case "#settings":
      app.append(header(window.location.hash));
      mainElm.innerHTML = "";
      mainElm.append(settingsPage());
      app.append(mainElm);
      app.append(footer());
      break;

    case "#login":
      mainElm.innerHTML = "";
      mainElm.append(loadLoginScreen());
      app.append(mainElm);
      break;

    case "#home":
      app.append(header(window.location.hash));
      mainElm.innerHTML = "";
      mainElm.append(homePage());
      app.append(mainElm);
      app.append(footer());
      break;

    case "":
    case "#":
      mainElm.innerHTML = "";
      mainElm.append(loadSplash());
      app.append(mainElm);
      break;

    default:
      mainElm.innerHTML = "";
      mainElm.append(loadOnboarding());
      app.append(mainElm);
      //attachOnboardingEvents();
      break;
  }
}

function renderPage() {
  renderRoute(window.location.hash);
}

window.addEventListener("load", renderPage);
window.addEventListener("hashchange", renderPage);


