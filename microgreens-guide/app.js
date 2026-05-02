(function () {
  const data = window.MICROGREENS_DATA || [];
  const combos = window.COMBOS_DATA || [];
  const grid = document.getElementById("crop-grid");
  const comboGrid = document.getElementById("combo-grid");
  const searchInput = document.getElementById("search");
  const chips = document.querySelectorAll(".chip");
  const noResults = document.getElementById("no-results");

  let activeFamily = "all";
  let query = "";

  function normalize(s) {
    return (s || "").toLowerCase().trim();
  }

  function matchesQuery(crop) {
    if (!query) return true;
    const hay = [
      crop.name,
      crop.latin,
      crop.flavor,
      ...(crop.benefits || []),
      ...(crop.tags || []),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(query);
  }

  function matchesFamily(crop) {
    if (activeFamily === "all") return true;
    return crop.family === activeFamily;
  }

  function visibleCrops() {
    // Show everything that matches family and query, regardless of stock
    return data.filter((c) => matchesFamily(c) && matchesQuery(c));
  }

  function familyLabel(f) {
    const map = {
      brassica: "Brassica",
      legume: "Legume",
      aster: "Asteraceae",
      amaranth: "Amaranthaceae",
      herb: "Herb",
      grain: "Grain / grass",
      other: "Other",
    };
    return map[f] || f;
  }

  const photos = window.CROP_PHOTOS || {};

  function renderCombos() {
    if (!comboGrid) return;
    comboGrid.innerHTML = "";
    combos.forEach((combo) => {
      const card = document.createElement("div");
      card.className = "combo-card";
      
      let imgHtml = "";
      if (combo.image) {
        imgHtml = `<img src="${combo.image}" class="combo-card__image" alt="${combo.name}" loading="lazy">`;
      }

      card.innerHTML = `
        ${imgHtml}
        <div class="combo-card__content">
          <h3 class="combo-card__title">${combo.name}</h3>
          <p class="combo-card__principles"><strong>Principles:</strong> ${combo.principles}</p>
          <div class="combo-card__crops">
            ${combo.crops.map(crop => `<span class="combo-card__crop-tag">${crop}</span>`).join("")}
          </div>
        </div>
      `;
      comboGrid.appendChild(card);
    });
  }

  function render() {
    const crops = visibleCrops();
    grid.innerHTML = "";

    if (crops.length === 0) {
      noResults.classList.remove("hidden");
      return;
    }
    noResults.classList.add("hidden");

    crops.forEach((crop, i) => {
      const article = document.createElement("article");
      article.className = "crop-card";
      if (crop.inStock === false) {
        article.classList.add("crop-card--out-of-stock");
      }
      article.style.setProperty("--stagger", String(i % 12));
      article.tabIndex = 0;
      article.setAttribute("role", "group");
      article.setAttribute("aria-label", `${crop.name} microgreen ${crop.inStock === false ? '(Out of stock)' : ''}`);

      const figure = document.createElement("figure");
      figure.className = "crop-card__figure";

      const src = photos[crop.id];
      if (src) {
        const img = document.createElement("img");
        img.className = "crop-card__photo";
        img.src = src;
        img.alt = `${crop.name} microgreens`;
        img.width = 720;
        img.height = 450;
        img.loading = "lazy";
        img.decoding = "async";
        figure.appendChild(img);
      }

      if (crop.inStock === false) {
        const badge = document.createElement("div");
        badge.className = "crop-card__stock-badge";
        badge.textContent = "Out of Stock";
        figure.appendChild(badge);
      }

      const overlay = document.createElement("div");
      overlay.className = "crop-card__overlay";

      const overlayLabel = document.createElement("p");
      overlayLabel.className = "crop-card__overlay-title";
      overlayLabel.textContent = "Benefits";

      const list = document.createElement("ul");
      list.className = "crop-card__benefits crop-card__benefits--overlay";
      (crop.benefits || []).forEach((b) => {
        const li = document.createElement("li");
        li.textContent = b;
        list.appendChild(li);
      });

      const tags = document.createElement("div");
      tags.className = "crop-card__tags crop-card__tags--overlay";
      (crop.tags || []).forEach((t) => {
        const span = document.createElement("span");
        span.className = "tag tag--overlay";
        span.textContent = t;
        tags.appendChild(span);
      });

      overlay.appendChild(overlayLabel);
      overlay.appendChild(list);
      overlay.appendChild(tags);
      figure.appendChild(overlay);

      const body = document.createElement("div");
      body.className = "crop-card__body";
      body.innerHTML = `
        <span class="crop-card__family">${familyLabel(crop.family)}</span>
        <span class="crop-card__name">${crop.name}</span>
        <span class="crop-card__latin">${crop.latin}</span>
        <span class="crop-card__meta"><span class="crop-card__flavor">${crop.flavor}</span></span>
      `;

      article.appendChild(figure);
      article.appendChild(body);
      grid.appendChild(article);
    });
  }

  searchInput.addEventListener("input", () => {
    query = normalize(searchInput.value);
    render();
  });

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("chip--active"));
      chip.classList.add("chip--active");
      activeFamily = chip.getAttribute("data-filter") || "all";
      render();
    });
  });

  render();
  renderCombos();
})();
