 import "../style.scss";   
 import "./header.scss";
 
 import logo from '../img/newsify_logo.png';

import { createSearchBar } from "../searchbar/searchbar.js";


const createHeader = (isFrontPage = true) => {
  const header = document.createElement("header");
  header.className = "header";

  header.innerHTML = `
    <div class="logo"><img src="${logo}" alt="Newsify logo" /><span>Newsify</span></div>
    ${isFrontPage ? createSearchBar() : ''}
  `;

  return header;
};

export default createHeader;



