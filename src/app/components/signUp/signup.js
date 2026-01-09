/* import { loadNewsFeed } from "../pages/home.js";

export const loadSignupScreen = () => {
  document.body.innerHTML = `
    <div class="login-container">
      <img src="logo.png" alt="Newsify Logo" class="logo" />
      <h1>Newsify</h1>
      <p class="welcome">Create your free account!</p>

      <form id="signupForm" class="login-form">
        <input type="email" id="signupEmail" placeholder="Email" required />
        
        <div class="password-wrapper">
          <input type="password" id="signupPassword" placeholder="Password" required />
          <button type="button" id="toggleSignupPassword" class="toggle-password"></button>
        </div>

        <button type="submit" class="login-btn primary">Sign up</button>
      </form>

      <p class="signup-text">Already have an account? <a href="#" id="loginLink">Sign in</a></p>
    </div>
  `;

  document.getElementById("toggleSignupPassword").addEventListener("click", () => {
    const passwordInput = document.getElementById("signupPassword");
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
  });

  document.getElementById("signupForm").addEventListener("submit", (e) => {
    e.preventDefault();
    signupUser();
  });

  document.getElementById("loginLink").addEventListener("click", () => {
    import("./login.js").then((m) => m.loadLoginScreen());
  });
};

const signupUser = () => {
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;

  if (!email.includes("@") || password.length < 4) {
    alert("Please enter a valid email and a password (min. 4 characters).");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const existing = users.find((user) => user.email === email);
  if (existing) {
    alert("User already exists. Please log in.");
    return;
  }

  const newUser = { email, password };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("user", JSON.stringify(newUser));

  loadNewsFeed(); //  redirect til feed
};
 */