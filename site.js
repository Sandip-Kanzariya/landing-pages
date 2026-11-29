"use strict";

(() => {
  const products = ELAN.products;
  const currentPage = document.body.dataset.page;
  const query = new URLSearchParams(location.search);
  const arrow = '<span aria-hidden="true">&#8594;</span>';
  const paths = {
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    message: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H5l-3 2V11.5A8.5 8.5 0 0 1 10.5 3h2a8.5 8.5 0 0 1 8.5 8.5Z"/><path d="M7 10h9M7 14h6"/>',
    sparkle: '<path d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7Z"/>',
    bottle: '<path d="M8 2h8v5H8zM9 7v3H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-2V7M8 14h8v5H8z"/>',
    filter: '<path d="M3 6h18M3 12h18M3 18h18M8 3v6M16 9v6M9 15v6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v1"/>',
    close: '<path d="m5 5 14 14M5 19 19 5"/>',
  };
  const icon = name => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
  const mark = `<span class="brand-monogram" aria-hidden="true">M<span>E</span></span><span class="brand-name">MAISON ÉLAN<small>THE ART OF FRAGRANCE</small></span>`;
  const current = page => currentPage === page ? 'aria-current="page"' : "";

  document.querySelector("[data-header]").innerHTML = `
    <div class="announcement">A WORLD OF EXCEPTIONAL FRAGRANCE. A SIGNATURE THAT IS YOURS.</div>
    <div class="masthead">
      <div class="header-left"><button class="menu-button icon-button" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="main-nav"><span></span><span></span></button><button class="search-trigger" type="button" data-search-open aria-label="Search fragrances">${icon("search")}<span>DISCOVER YOUR SCENT</span></button></div>
      <a class="brand" href="index.html" aria-label="Maison Elan home">${mark}</a>
      <a class="header-contact" href="contact.html" aria-label="Contact Maison Elan">${icon("message")}<span>LET'S TALK FRAGRANCE</span></a>
    </div>
    <nav class="main-nav" id="main-nav" aria-label="Main navigation">
      <a href="shop.html" ${current("shop")}>ALL FRAGRANCES</a>
      <a href="shop.html?audience=For+her">FOR HER</a><a href="shop.html?audience=For+him">FOR HIM</a><a href="shop.html?audience=Unisex">UNISEX</a>
      <a href="designers.html" ${current("designers")}>THE DESIGNERS</a><a href="about.html" ${current("about")}>OUR WORLD</a><a href="contact.html" ${current("contact")}>CONTACT</a>
    </nav>`;
  document.querySelector("[data-footer]").innerHTML = `
    <div class="footer-main"><div class="footer-brand"><a class="brand" href="index.html">${mark}</a><p>Exceptional fragrances.<br>Personal discoveries.</p></div>
      <div class="footer-column"><h2>DISCOVER</h2><a href="shop.html">All fragrances</a><a href="shop.html?audience=For+her">For her</a><a href="shop.html?audience=For+him">For him</a><a href="shop.html?audience=Unisex">Unisex</a></div>
      <div class="footer-column"><h2>MAISON ELAN</h2><a href="about.html">Our world</a><a href="designers.html">The designers</a><a href="contact.html">Get in touch</a><a href="credits.html">Photography &amp; credits</a></div>
      <div class="footer-concierge"><h2>A MORE PERSONAL DISCOVERY</h2><p>A fragrance you are curious about?<br>A gift you want to get just right?</p><a class="text-link" href="contact.html">START A CONVERSATION ${arrow}</a><span>Browse online. Enquire personally.</span></div>
    </div><div class="footer-bottom"><span>&copy; ${new Date().getFullYear()} Maison Elan</span><a href="credits.html">Sample catalogue &amp; brand information</a><a href="contact.html#privacy">Privacy</a><a href="#main">BACK TO TOP &#8593;</a></div>`;

  document.querySelectorAll("[data-icon]").forEach(element => {
    element.innerHTML = icon(element.dataset.icon);
    element.setAttribute("aria-hidden", "true");
  });

  const menuButton = document.querySelector(".menu-button");
  const nav = document.querySelector("#main-nav");
  const closeMenu = () => {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
  };
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    nav.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuButton.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!event.target.closest("[data-header]")) closeMenu();
  });
  nav.addEventListener("focusout", event => {
    if (!nav.contains(event.relatedTarget) && event.relatedTarget !== menuButton) closeMenu();
  });
  matchMedia("(min-width: 901px)").addEventListener("change", closeMenu);

  function card(product) {
    return `<article class="product-card">
      <div class="product-image-wrap"><a class="product-image-link" href="product.html?id=${product.id}" aria-label="Discover ${product.brand} ${product.name}"><img src="${product.image}" alt="${product.brand} ${product.name} fragrance photograph" style="object-position:${product.position}" width="700" height="875" loading="lazy"></a><span class="product-tag">${product.tag}</span><button type="button" class="quick-view" data-quick="${product.id}" aria-label="Quick view ${product.name}">QUICK VIEW <span aria-hidden="true">+</span></button></div>
      <div class="product-card-copy"><p class="product-brand">${product.brand}</p><h3><a href="product.html?id=${product.id}">${product.name}</a></h3><p class="product-type">${product.type} <span>&middot;</span> ${product.audience}</p><p class="product-notes">${product.notes.join(" &middot; ")}</p><a class="product-discover" href="product.html?id=${product.id}">DISCOVER FRAGRANCE ${arrow}</a></div>
    </article>`;
  }
  const featured = document.querySelector("[data-featured]");
  if (featured) featured.innerHTML = products.slice(0, 4).map(card).join("");

  const quickDialog = document.createElement("dialog");
  quickDialog.className = "quick-dialog";
  quickDialog.setAttribute("aria-labelledby", "quick-title");
  document.body.append(quickDialog);
  const searchDialog = document.createElement("dialog");
  searchDialog.className = "search-dialog";
  searchDialog.setAttribute("aria-labelledby", "search-title");
  searchDialog.innerHTML = `<button class="dialog-close icon-button" data-close type="button" aria-label="Close search">${icon("close")}</button><p class="eyebrow">A NEW DISCOVERY IS A SEARCH AWAY</p><h2 id="search-title">What speaks to you?</h2><label class="global-search-label">${icon("search")}<span class="sr-only">Search fragrances, designers, or notes</span><input type="search" id="global-search" placeholder="A fragrance, a designer, a note..." autocomplete="off"></label><p class="search-result-label" id="search-result-count" role="status"></p><div class="search-results" id="search-results"></div><a class="text-link" href="shop.html">EXPLORE THE FULL COLLECTION ${arrow}</a>`;
  document.body.append(searchDialog);
  for (const dialog of [quickDialog, searchDialog]) {
    dialog.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        event.preventDefault();
        dialog.close();
      }
    });
    dialog.addEventListener("click", event => {
      if (event.target.closest("[data-close]") || event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => document.documentElement.classList.remove("has-dialog"));
  }
  const openDialog = dialog => {
    closeMenu();
    dialog.showModal();
    document.documentElement.classList.add("has-dialog");
  };
  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-quick]");
    if (!trigger) return;
    const product = products.find(item => item.id === trigger.dataset.quick);
    if (!product) throw new Error("The requested quick-view product is not in the catalogue.");
    quickDialog.innerHTML = `<button class="dialog-close icon-button" data-close type="button" aria-label="Close quick view">${icon("close")}</button><div class="quick-layout"><img src="${product.image}" alt="${product.brand} ${product.name}" style="object-position:${product.position}" width="700" height="875"><div class="quick-copy"><p class="eyebrow">${product.brand}</p><h2 id="quick-title">${product.name}</h2><p class="product-type">${product.type} &middot; ${product.audience}</p><p>${product.description}</p><div class="note-tags">${product.notes.map(note => `<span>${note}</span>`).join("")}</div><a class="button button-dark" href="product.html?id=${product.id}">VIEW FULL DETAILS ${arrow}</a><a class="text-link" href="contact.html?product=${product.id}">ENQUIRE ABOUT THIS FRAGRANCE ${arrow}</a></div></div>`;
    openDialog(quickDialog);
  });
  const searchableText = product => [product.name, product.brand, product.family, ...product.notes, product.opening, product.heart, product.base].join(" ").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const normalizeSearch = text => text.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const globalSearch = document.querySelector("#global-search");
  function renderSearch() {
    const term = normalizeSearch(globalSearch.value);
    const matches = products.filter(product => searchableText(product).includes(term));
    document.querySelector("#search-result-count").textContent = term ? `${matches.length} fragrance${matches.length === 1 ? "" : "s"} found` : "A FEW PLACES TO BEGIN";
    document.querySelector("#search-results").innerHTML = matches.length ? matches.map(product => `<a href="product.html?id=${product.id}"><img src="${product.image}" alt="" width="80" height="100"><span><small>${product.brand}</small><strong>${product.name}</strong><span>${product.notes.join(" · ")}</span></span>${arrow}</a>`).join("") : '<p class="search-empty">No matching fragrances. Try a designer, a different note, or a broader search.</p>';
  }
  document.querySelector("[data-search-open]").addEventListener("click", () => {
    renderSearch();
    openDialog(searchDialog);
    globalSearch.focus();
  });
  globalSearch.addEventListener("input", renderSearch);

  const slides = [...document.querySelectorAll("[data-slide]")];
  if (slides.length) {
    let activeSlide = 0;
    const showSlide = offset => {
      activeSlide = (activeSlide + offset + slides.length) % slides.length;
      slides.forEach((slide, index) => { slide.hidden = index !== activeSlide; });
      document.querySelector("#slide-count").innerHTML = `0${activeSlide + 1} <span>/ 0${slides.length}</span>`;
    };
    document.querySelector("[data-slide-prev]").addEventListener("click", () => showSlide(-1));
    document.querySelector("[data-slide-next]").addEventListener("click", () => showSlide(1));
  }

  const catalogue = document.querySelector("[data-catalogue]");
  if (catalogue) {
    const families = [...new Set(products.map(product => product.family))];
    const brands = ELAN.designers.map(designer => designer.name).sort();
    const filterMarkup = (items, name) => items.map(value => `<label class="check-row"><input type="checkbox" name="${name}" value="${value}"><span>${value}</span><small>${products.filter(product => product[name] === value).length}</small></label>`).join("");
    document.querySelector("[data-family-filters]").innerHTML = filterMarkup(families, "family");
    document.querySelector("[data-designer-filters]").innerHTML = filterMarkup(brands, "brand");
    const search = document.querySelector("#catalogue-search");
    const sort = document.querySelector("#sort");
    const filters = document.querySelector("#catalogue-filters");
    const filterToggle = document.querySelector(".filter-toggle");
    const filterLayout = document.querySelector(".catalogue-layout");
    const desktopFilters = matchMedia("(min-width: 901px)");
    const setFiltersOpen = open => {
      filterToggle.setAttribute("aria-expanded", String(open));
      filters.classList.toggle("is-open", open);
      filterLayout.classList.toggle("filters-collapsed", !open);
    };
    setFiltersOpen(desktopFilters.matches);
    desktopFilters.addEventListener("change", event => setFiltersOpen(event.matches));
    filters.querySelectorAll('input[type="checkbox"]').forEach(input => { input.checked = query.getAll(input.name).includes(input.value); });
    filters.querySelectorAll('input[name="audience"]').forEach(input => { input.checked = input.value === (["For her", "For him", "Unisex"].includes(query.get("audience")) ? query.get("audience") : ""); });
    search.value = query.get("q") || "";
    sort.value = ["name", "designer"].includes(query.get("sort")) ? query.get("sort") : "featured";

    function renderCatalogue(updateUrl = true) {
      const selected = name => [...filters.querySelectorAll(`input[name="${name}"]:checked`)].map(input => input.value);
      const activeFamilies = selected("family");
      const activeBrands = selected("brand");
      const audience = selected("audience")[0] || "";
      const term = normalizeSearch(search.value);
      const matches = products.filter(product =>
        (!activeFamilies.length || activeFamilies.includes(product.family)) &&
        (!activeBrands.length || activeBrands.includes(product.brand)) &&
        (!audience || product.audience === audience || product.audience === "Unisex") &&
        searchableText(product).includes(term)
      );
      if (sort.value === "name") matches.sort((a, b) => a.name.localeCompare(b.name));
      if (sort.value === "designer") matches.sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name));
      catalogue.innerHTML = matches.map(card).join("");
      document.querySelector("#product-count").textContent = `${matches.length} fragrance${matches.length === 1 ? "" : "s"} to discover`;
      document.querySelector("#empty-state").hidden = matches.length !== 0;
      const chips = document.querySelector("#active-filters");
      chips.replaceChildren();
      const addChip = (text, clear) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = `${text} ×`;
        button.setAttribute("aria-label", `Remove filter: ${text}`);
        button.addEventListener("click", () => {
          clear();
          renderCatalogue();
          filterToggle.focus();
        });
        chips.append(button);
      };
      filters.querySelectorAll('input:checked').forEach(input => {
        if (!input.value) return;
        addChip(input.value, () => {
          if (input.name === "audience") filters.querySelector('input[name="audience"][value=""]').checked = true;
          else input.checked = false;
        });
      });
      if (term) addChip(search.value.trim(), () => { search.value = ""; });
      if (updateUrl) {
        const url = new URL(location.href);
        ["family", "brand", "audience", "q", "sort"].forEach(name => url.searchParams.delete(name));
        activeFamilies.forEach(value => url.searchParams.append("family", value));
        activeBrands.forEach(value => url.searchParams.append("brand", value));
        if (audience) url.searchParams.set("audience", audience);
        if (term) url.searchParams.set("q", search.value.trim());
        if (sort.value !== "featured") url.searchParams.set("sort", sort.value);
        history.replaceState(null, "", url);
      }
    }
    filters.addEventListener("change", () => renderCatalogue());
    search.addEventListener("input", () => renderCatalogue());
    sort.addEventListener("change", () => renderCatalogue());
    document.querySelectorAll("[data-reset]").forEach(button => button.addEventListener("click", () => {
      filters.querySelectorAll('input[type="checkbox"]').forEach(input => { input.checked = false; });
      filters.querySelector('input[name="audience"][value=""]').checked = true;
      search.value = "";
      sort.value = "featured";
      renderCatalogue();
      filterToggle.focus();
    }));
    filterToggle.addEventListener("click", () => {
      setFiltersOpen(filterToggle.getAttribute("aria-expanded") !== "true");
    });
    renderCatalogue(false);
  }

  const productPage = document.querySelector("[data-product]");
  if (productPage) {
    const product = products.find(item => item.id === query.get("id"));
    if (!product) {
      document.title = "Fragrance not found | Maison Elan";
      productPage.innerHTML = `<section class="page-intro not-found"><p class="eyebrow">LET'S FIND A DIFFERENT DIRECTION</p><h1>This fragrance isn't in our collection.</h1><p>The link may be incomplete or out of date.</p><a class="button button-dark" href="shop.html">EXPLORE THE COLLECTION ${arrow}</a></section>`;
    } else {
      document.title = `${product.brand} ${product.name} | Maison Elan`;
      document.querySelector('meta[name="description"]').content = `${product.brand} ${product.name}: ${product.notes.join(", ")}. Discover its scent profile and enquire with Maison Elan.`;
      const related = [...products.filter(item => item.id !== product.id && (item.family === product.family || item.brand === product.brand)), ...products.filter(item => item.id !== product.id && item.family !== product.family && item.brand !== product.brand)].slice(0, 4);
      productPage.innerHTML = `
        <div class="breadcrumb"><a href="index.html">Home</a><span>/</span><a href="shop.html">The collection</a><span>/</span><span>${product.name}</span></div>
        <section class="product-detail"><div class="product-gallery"><div class="detail-photo"><img id="detail-image" src="${product.image}" alt="${product.brand} ${product.name} fragrance photograph" style="object-position:${product.position}" width="1000" height="1250"><span class="detail-photo-caption">THE FRAGRANCE, UP CLOSE</span></div><div class="gallery-options" role="group" aria-label="Product photograph view"><button type="button" data-photo="full" aria-pressed="true">FULL PHOTOGRAPH</button><button type="button" data-photo="detail" aria-pressed="false">BOTTLE DETAIL <span aria-hidden="true">+</span></button></div>${product.imageNote ? `<p class="image-note">${product.imageNote}</p>` : ""}</div>
        <div class="detail-copy"><a class="eyebrow designer-link" href="shop.html?brand=${encodeURIComponent(product.brand)}">${product.brand} ${arrow}</a><h1>${product.name}</h1><p class="detail-type">${product.type} <span>&middot;</span> ${product.audience}</p><div class="note-tags">${product.notes.map(note => `<span>${note}</span>`).join("")}</div><p class="detail-description">${product.description}</p><fieldset class="size-options"><legend>EXPLORE A SIZE</legend>${product.sizes.map((size, index) => `<label><input type="radio" name="size" value="${size}" ${index === 0 ? "checked" : ""}><span>${size}</span></label>`).join("")}</fieldset><a class="button button-dark" id="product-enquiry" href="contact.html?product=${product.id}&amp;size=${encodeURIComponent(product.sizes[0])}">ENQUIRE ABOUT THIS FRAGRANCE ${arrow}</a><p class="enquiry-caption">${icon("message")} Personal guidance. No online checkout.</p><div class="detail-facts"><div><span>FRAGRANCE FAMILY</span><strong>${product.family}</strong></div><div><span>THE CHARACTER</span><strong>${product.mood}</strong></div></div><details open><summary>The story in the notes <span>+</span></summary><p>${product.occasion} The opening introduces the fragrance, the heart gives it character, and the base is what lingers.</p></details><details><summary>Availability &amp; product information <span>+</span></summary><p>This is a sample catalogue entry. Ask about current availability, bottle sizes, pricing, and the full ingredient list. Photographs and descriptions are illustrative and do not indicate stock.</p></details></div></section>
        <section class="scent-pyramid section"><div class="section-title"><p class="eyebrow">A COMPOSITION THAT UNFOLDS</p><h2>The scent journey</h2></div><div class="scent-notes"><article><span>01</span><p class="eyebrow">THE FIRST IMPRESSION</p><h3>Top notes</h3><p>${product.opening}</p></article><article><span>02</span><p class="eyebrow">THE ESSENCE OF THE SCENT</p><h3>Heart notes</h3><p>${product.heart}</p></article><article><span>03</span><p class="eyebrow">WHAT STAYS WITH YOU</p><h3>Base notes</h3><p>${product.base}</p></article></div></section>
        <section class="section"><div class="section-title"><p class="eyebrow">CONTINUE YOUR DISCOVERY</p><h2>You may also be drawn to</h2></div><div class="product-grid">${related.map(card).join("")}</div></section>`;
      document.querySelectorAll('input[name="size"]').forEach(input => input.addEventListener("change", () => {
        document.querySelector("#product-enquiry").href = `contact.html?${new URLSearchParams({ product: product.id, size: input.value })}`;
      }));
      document.querySelectorAll("[data-photo]").forEach(button => button.addEventListener("click", () => {
        document.querySelector("#detail-image").classList.toggle("is-zoomed", button.dataset.photo === "detail");
        document.querySelectorAll("[data-photo]").forEach(option => option.setAttribute("aria-pressed", String(option === button)));
      }));
    }
  }

  const designers = document.querySelector("[data-designers]");
  if (designers) {
    designers.innerHTML = ELAN.designers.map(designer => `<article class="designer-card"><a href="shop.html?brand=${encodeURIComponent(designer.name)}"><img src="${designer.image}" alt="${designer.name} fragrance" width="700" height="875" loading="lazy"><div><p class="eyebrow">${designer.origin}</p><h2>${designer.name}</h2><p>${designer.text}</p><span class="underlined">EXPLORE THE HOUSE ${arrow}</span></div></a></article>`).join("");
  }
  const credits = document.querySelector("[data-credits]");
  if (credits) credits.innerHTML = products.map(product => `<li><strong>${product.brand} / ${product.name}</strong><a href="${product.source}" target="_blank" rel="noopener noreferrer">${product.photographer} / Unsplash &#8599;</a></li>`).join("");

  const form = document.querySelector("#enquiry-form");
  if (form) {
    const productSelect = form.elements.product;
    products.forEach(product => productSelect.add(new Option(`${product.brand} — ${product.name}`, product.id)));
    const product = products.find(item => item.id === query.get("product"));
    if (product) {
      productSelect.value = product.id;
      form.elements.topic.value = "Product enquiry";
      const size = product.sizes.includes(query.get("size")) ? ` (${query.get("size")})` : "";
      form.elements.message.value = `I would like to know more about ${product.brand} ${product.name}${size}. Please share details about availability and pricing.`;
    } else if ([...form.elements.topic.options].some(option => option.value === query.get("topic"))) {
      form.elements.topic.value = query.get("topic");
    }
    if (ELAN.email) {
      const address = document.querySelector("[data-contact-address]");
      const link = document.createElement("a");
      link.href = `mailto:${ELAN.email}`;
      link.textContent = ELAN.email;
      address.append(link);
      document.querySelector("#delivery-notice span").textContent = "Prepare your message, then open your email app to send it. This website does not send or store your enquiry.";
    }
    const draftPanel = document.querySelector("#draft-panel");
    form.addEventListener("input", () => { draftPanel.hidden = true; });
    form.addEventListener("submit", event => {
      event.preventDefault();
      for (const name of ["name", "message"]) {
        const field = form.elements[name];
        const minimum = name === "message" ? 10 : 1;
        if (field.value.trim().length < minimum) {
          field.setCustomValidity(name === "name" ? "Please enter your name." : "Please enter at least 10 characters, not counting surrounding spaces.");
          field.reportValidity();
          field.addEventListener("input", () => field.setCustomValidity(""), { once: true });
          return;
        }
      }
      if (!form.reportValidity()) return;
      const chosen = products.find(item => item.id === productSelect.value);
      const subject = `Maison Elan — ${form.elements.topic.value}${chosen ? `: ${chosen.brand} ${chosen.name}` : ""}`;
      const body = `Hello Maison Elan,\n\n${form.elements.message.value.trim()}\n\nTopic: ${form.elements.topic.value}\nFragrance: ${chosen ? `${chosen.brand} ${chosen.name}` : "Help me discover"}\n\n${form.elements.name.value.trim()}\n${form.elements.email.value.trim()}`;
      document.querySelector("#draft-text").value = `${subject}\n\n${body}`;
      document.querySelector("#copy-status").textContent = "";
      draftPanel.hidden = false;
      if (ELAN.email) {
        const link = document.querySelector("#email-enquiry");
        link.hidden = false;
        link.href = `mailto:${ELAN.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        document.querySelector("#delivery-status").textContent = "Nothing has been sent yet. Open your email app and send the message there, or copy the draft.";
      }
      document.querySelector("#draft-heading").focus();
    });
    form.querySelector('button[type="submit"]').disabled = false;
    document.querySelector("#copy-enquiry").addEventListener("click", async () => {
      const draft = document.querySelector("#draft-text");
      const status = document.querySelector("#copy-status");
      if (!navigator.clipboard?.writeText) {
        draft.focus();
        draft.select();
        status.textContent = "Clipboard access is unavailable here. Your draft is selected; copy it manually.";
        return;
      }
      try {
        await navigator.clipboard.writeText(draft.value);
        status.textContent = "Enquiry copied. Nothing has been sent.";
      } catch (error) {
        console.error("Could not copy the enquiry:", error);
        draft.focus();
        draft.select();
        status.textContent = "Your browser blocked clipboard access. Your draft is selected; copy it manually.";
      }
    });
  }
})();
