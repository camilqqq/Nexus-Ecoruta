function cargarGoogleTranslate() {
  if (document.getElementById("gt-script")) return;

  const style = document.createElement("style");
  style.textContent = `
    .goog-te-banner-frame, .skiptranslate, #goog-gt-tt, .goog-te-balloon-frame {
      display: none !important;
    }
    body { top: 0px !important; }
  `;
  document.head.appendChild(style);

  const gtDiv = document.createElement("div");
  gtDiv.id = "google_translate_element";
  gtDiv.style.display = "none";
  document.body.appendChild(gtDiv);

  window.googleTranslateElementInit = function () {
    new google.translate.TranslateElement(
      { pageLanguage: "es", includedLanguages: "es,en", autoDisplay: false },
      "google_translate_element"
    );
  };

  const script = document.createElement("script");
  script.id = "gt-script";
  script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  script.async = true;
  document.body.appendChild(script);
}

function setGoogTransCookie(lang) {
  if (lang === "en") {
    document.cookie = `googtrans=/es/en; path=/`;
    document.cookie = `googtrans=/es/en; path=/; domain=${window.location.hostname}`;
  } else {
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname}`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const selector = document.getElementById("language-selector");
  if (selector) selector.classList.add("notranslate");

  const savedLang = localStorage.getItem("selectedLang") || "es";
  if (selector) {
    selector.value = savedLang;
    selector.addEventListener("change", (event) => {
      const lang = event.target.value;
      localStorage.setItem("selectedLang", lang);
      setGoogTransCookie(lang);
      location.reload();
    });
  }

  // Solo carga Google Translate si el usuario pidió inglés
  if (savedLang === "en") {
    setGoogTransCookie("en");
    cargarGoogleTranslate();
  }
});
