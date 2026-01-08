/* import "../style.scss"; 
import loadLoginScreen from "./login.js"; // Til log ud

export default function loadWelcomeScreen() {
  document.body.innerHTML = `
    <div class="greeting">
      <h2>Welcome back</h2>
      <p>This is your Newsify feed.</p>
      <button id="logoutBtn">Log out</button>
    </div>
  `;

  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("user");
    loadLoginScreen(); // Brug login.js i stedet for reload
  });
}
 */