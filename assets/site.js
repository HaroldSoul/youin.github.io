(() => {
  document.querySelectorAll("[data-language]").forEach((link) => {
    link.addEventListener("click", () => {
      try {
        localStorage.setItem("youin-language", link.dataset.language);
      } catch (_) {
        /* Optional. */
      }
      const url = new URL(link.href);
      url.hash = location.hash;
      link.href = url.href;
    });
  });
  const config = window.YOUIN_CONFIG || {};
  const setLinks = (selector, url) => {
    if (url) document.querySelectorAll(selector).forEach((link) => { link.href = url; });
  };
  setLinks("[data-bug-report-link]", config.bugReportForm);
  setLinks("[data-request-link]", config.gameRequestForm);
  if (config.googlePlay) {
    const url = new URL(config.googlePlay);
    url.searchParams.set("hl", document.documentElement.lang);
    setLinks("[data-play-link]", url.href);
  }
  const email = (config.supportEmail || "").trim();
  if (email) {
    setLinks("[data-support-link]", `mailto:${email}`);
    document.querySelectorAll("[data-support-email]").forEach((item) => { item.textContent = email; });
  }
})();
