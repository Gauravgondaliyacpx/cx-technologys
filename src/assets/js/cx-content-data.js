(function () {
  async function loadContentData() {
    try {
      const response = await fetch("/assets/data/content.json", { cache: "no-store" });
      if (!response.ok) return null;
      return await response.json();
    } catch (_) {
      return null;
    }
  }

  function getValue(data, key) {
    return key.split(".").reduce((value, segment) => value && value[segment], data);
  }

  function applyDataHooks(root, data) {
    root.querySelectorAll("[data-content-text]").forEach(element => {
      const value = getValue(data, element.dataset.contentText);
      if (value !== undefined && value !== null) element.textContent = value;
    });
    root.querySelectorAll("[data-content-image]").forEach(element => {
      const value = getValue(data, element.dataset.contentImage);
      if (value) element.setAttribute("src", value);
    });
    root.querySelectorAll("[data-content-video]").forEach(element => {
      const value = getValue(data, element.dataset.contentVideo);
      if (value) element.setAttribute("src", value);
    });
  }

  function limitCollectionItems(root, data) {
    const selector = ".showcase-grid__item, .collection-list__item";
    root.querySelectorAll(selector).forEach((item, index) => {
      item.style.display = index < (item.classList.contains("showcase-grid__item")
        ? data.showcaseLimit
        : data.collectionLimit) ? "" : "none";
    });
  }

  loadContentData().then(data => {
    if (!data) return;
    applyDataHooks(document, data);
    limitCollectionItems(document, data);
  });
})();
