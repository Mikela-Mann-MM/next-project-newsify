/* import "../style.scss";
import "./login.scss";
import logo from '../img/newsify_logo.png';

import loadHomeScreen from "./home.js";
import { renderPage } from "../main.js";

export const loadLoginScreen = () => {
  // Sørg for at app er skjult under login
  const appContainer = document.querySelector("#app");
  if (appContainer) {
    appContainer.style.display = "none";
  }
  
  
  const currentContent = document.body.innerHTML;
  const appContainerHTML = appContainer ? appContainer.outerHTML : "";
  document.body.innerHTML = appContainerHTML;
  
  
  const loginElement = document.createElement('div');
  loginElement.className = 'login-container';
  loginElement.innerHTML = `
    <div class="logo"><img src="${logo}" alt="Newsify logo" />
      <h1>Newsify</h1>
      <p class="welcome">Welcome! Let's dive into your account!</p>
      
      <form id="loginForm" class="login-form">
        <input type="email" id="email" placeholder="Email" required />
        
        <div class="password-wrapper">
          <input type="password" id="password" placeholder="Password" required />
          <button type="button" id="togglePassword" class="toggle-password"><i class="fa-solid fa-eye-slash"></i></button>
        </div>
        
        <button type="submit" class="login-btn primary">Sign in with password</button>
      </form>
      
      <p class="signup-text">Don't have an account? <a href="#" id="signupLink">Sign up</a></p>
    </div>
  `;
  
  document.body.appendChild(loginElement);

  document.getElementById("togglePassword").addEventListener("click", () => {
    const passwordInput = document.getElementById("password");
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
    
    // Toggle the øje iconet
    const eyeIcon = document.querySelector("#togglePassword i");
    if (eyeIcon) {
      eyeIcon.className = type === "password" ? "fa-solid fa-eye-slash" : "fa-solid fa-eye";
    }
  });

  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    loginWithPassword();
  });

  document.getElementById("signupLink").addEventListener("click", async event => {

    event.preventDefault();


    // Opret gæstebruger i localStorage
    localStorage.setItem("user", JSON.stringify({
      username: "gæstebruger",
      email: "gæst@eksempel.dk"
    }));
    
    // Transition til homeskærm
    //cleanupLoginScreen();
    window.location.hash = "#home";
    
    await renderPage();

    import("../main.js").then(module => {
      if (module.renderPage) {
        module.renderPage();
      }
    });
  });
};

// clean up
const cleanupLoginScreen = () => {
  //fjern login container
  const loginContainer = document.querySelector('.login-container');
  if (loginContainer) {
    loginContainer.remove();
  }
  
  // vis app container
  const appContainer = document.querySelector("#app");
  if (appContainer) {
    appContainer.style.display = "block";
  }
};

const loginWithPassword = () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const match = users.find((user) => user.email === email && user.password === password);

  if (match) {
    localStorage.setItem("user", JSON.stringify(match));
    
    // Clean up login og vis app
    cleanupLoginScreen();
    
    // Navviger til home page
    window.location.hash = "#home";
    
    // Load home screen 
    renderPage();
  } else {
    alert("Invalid login. Please try again.");
  }
};

export default loadLoginScreen; */