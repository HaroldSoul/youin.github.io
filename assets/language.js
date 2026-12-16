/* Runs in <head>: language URLs stay useful without JavaScript or localStorage. */
(() => {
  const links = [
    ...document.querySelectorAll('link[rel="alternate"][hreflang]'),
  ];
  let saved;
  try {
    saved = localStorage.getItem("youin-language");
  } catch (_) {
    /* Storage is optional. */
  }
  const requested = new URLSearchParams(location.search).get("lang");
  const current = document.documentElement.lang;
  // An explicit /en/ link (including links from the app) always opens in English.
  const isLanguage = (value) => value === "ko" || value === "en";
  const fallback = (navigator.language || "").toLowerCase().startsWith("en") ? "en" : "ko";
  const preferred = isLanguage(requested) ? requested
    : current === "en" ? current
    : isLanguage(saved) ? saved : fallback;
  if (isLanguage(requested)) {
    try {
      localStorage.setItem("youin-language", requested);
    } catch (_) {
      /* Optional. */
    }
  }
  if (preferred !== current) {
    const target = links.find((link) => link.hreflang === preferred);
    if (target) {
      const url = new URL(target.getAttribute("href"), document.baseURI);
      url.search = location.search;
      url.hash = location.hash;
      location.replace(url.href);
    }
  }
})();
