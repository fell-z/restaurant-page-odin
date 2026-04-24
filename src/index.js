import "./styles.css";
import { showContact, showHome, showMenu } from "./tabs.js";

const contentDiv = document.getElementById("content");
const homeTabButton = document.querySelector(".home-tab-btn");
const menuTabButton = document.querySelector(".menu-tab-btn");
const contactTabButton = document.querySelector(".contact-tab-btn");

let selectedButton = homeTabButton;
selectedButton.classList.add("selected");

function switchActiveButton(button) {
  selectedButton.classList.remove("selected");

  selectedButton = button;
  selectedButton.classList.add("selected");
}

function tabButtonHandler(tabFunction) {
  return function(e) {
    contentDiv.textContent = "";
    switchActiveButton(e.target);
    tabFunction();
  }
}

homeTabButton.addEventListener("click", tabButtonHandler(showHome));
menuTabButton.addEventListener("click", tabButtonHandler(showMenu));
contactTabButton.addEventListener("click", tabButtonHandler(showContact));

document.addEventListener("DOMContentLoaded", showHome);
