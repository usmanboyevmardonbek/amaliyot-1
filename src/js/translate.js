import {translations} from  "./translations.js"

let selectedLanguage = localStorage.getItem("language") || "uz"

const elements = document.querySelectorAll("[data-key]");


function translatePage(lang) {
  elements.forEach((element) => {
    let key = element.getAttribute("data-key")
    const translation = translations?.[lang]?.[key]

    if(!!translation) {
      element.textContent = translation
    }
  })
}

const langButton = document.querySelector(".lang-button")
const languageDropdown = document.querySelector(".language-dropdown")

langButton.addEventListener("click", () => {
  languageDropdown.classList.toggle("active")
})

window.addEventListener("click", (e) => {
  if(!langButton.contains(e.target)) {
    languageDropdown.classList.remove("active")
  }
})

const tarjimaTugmalar = document.querySelectorAll("[data-lang]");

tarjimaTugmalar.forEach((tugma) => {
  tugma.addEventListener("click", () => {
   const language =  tugma.getAttribute("data-lang");
    if(!!language) {
      localStorage.setItem("language", language)
      translatePage(language)
    }
  })
})
translatePage(selectedLanguage)
