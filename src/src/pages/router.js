/* import loadLoginScreen from './login.js';
import loadSplash from './splash.js';
import loadWelcomeScreen from './welcome.js';


function initApp() {
  // Check if we already have a stored user, go directly to welcome screen if so
  const user = JSON.parse(localStorage.getItem("user"));
  
  location.href = user ? '#onboarding' : '#splash';
}

// Export default initApp for direct imports
export default initApp; */