// 1. Ocultar la barra superior fea de Google Translate con CSS
const style = document.createElement("style");
style.textContent = `
  .goog-te-banner-frame,
  .skiptranslate,
  #goog-gt-tt,
  .goog-te-balloon-frame {
    display: none !important;
  }
  body {
    top: 0px !important;
  }
`;
document.head.appendChild(style);

// 2. Función que inicializa Google Translate en segundo plano
window.googleTranslateElementInit = function () {
  new google.translate.TranslateElement(
    {
      pageLanguage: "es",
      includedLanguages: "es,en",
      autoDisplay: false
    },
    "google_translate_element"
  );
};

// 3. Guardar/limpiar la cookie que usa Google Translate para mantener el idioma en TODAS las páginas
function setGoogTransCookie(lang) {
  const value = lang === "en" ? "/es/en" : "/es/es";
  document.cookie = `googtrans=${value}; path=/`;
  document.cookie = `googtrans=${value}; path=/; domain=${window.location.hostname}`;
}

document.addEventListener("DOMContentLoaded", () => {
  // Crear el contenedor oculto para Google Translate
  const gtDiv = document.createElement("div");
  gtDiv.id = "google_translate_element";
  gtDiv.style.display = "none";
  document.body.appendChild(gtDiv);

  // Evitar que Google traduzca los selectores de idioma/tema
  const selector = document.getElementById("language-selector");
  if (selector) selector.classList.add("notranslate");

  const savedLang = localStorage.getItem("selectedLang") || "es";
  if (selector) {
    selector.value = savedLang;

    selector.addEventListener("change", (event) => {
      const lang = event.target.value;
      localStorage.setItem("selectedLang", lang);
      setGoogTransCookie(lang);

      // Si el combo oculto de Google ya cargó, cambiar idioma al instante
      const gtCombo = document.querySelector(".goog-te-combo");
      if (gtCombo && lang === "en") {
        gtCombo.value = "en";
        gtCombo.dispatchEvent(new Event("change"));
      } else {
        location.reload();
      }
    });
  }

  // Aplicar el idioma guardado antes de cargar el script de Google
  setGoogTransCookie(savedLang);

  // Cargar el script oficial de Google Translate
  const script = document.createElement("script");
  script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  document.body.appendChild(script);
});
