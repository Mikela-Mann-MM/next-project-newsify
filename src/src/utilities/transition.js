/* 
export function transition(callback, type = "fade") {
    if (type === "fade") {
      document.body.classList.add('fade-out');
    } else if (type === "slide") {
      document.body.classList.add('slide-out-left');
    }
  
    setTimeout(() => {
      callback(); // Skift skærm, fx loadLoginScreen()
  
      if (type === "fade") {
        document.body.classList.remove('fade-out');
        document.body.classList.add('fade-in');
      } else if (type === "slide") {
        document.body.classList.remove('slide-out-left');
        document.body.classList.add('slide-in-right');
      }
  
      setTimeout(() => {
        document.body.classList.remove('fade-in');
        document.body.classList.remove('slide-in-right');
      }, 400); // Matcher animationstiden
    }, 400);
  }


export function showLoader() {
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.innerHTML = `
      <div class="spinner"></div>
    `;
    document.body.appendChild(loader);
  }
  
  export function hideLoader() {
    const loader = document.querySelector('.loader');
    if (loader) {
      loader.remove();
    }
  }
   */