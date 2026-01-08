import "../style.scss";   
import "./switch.scss";

const createSwitch = () => {
  const divElm = document.createElement("div");
  div.className = "categorySwitch";

  div.innerHTML = `
            <label class="switch">
                <input type="checkbox" id="switch" />
                <span class="slider round"></span>
            </label>
  `;

  return div;
};

export default createSwitch;
