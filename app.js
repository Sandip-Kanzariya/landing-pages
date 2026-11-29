"use strict";

const page = location.pathname.split("/").pop() || "index.html";
const params = new URLSearchParams(location.search);
const arrow = '<span aria-hidden="true">&#8599;</span>';

document.querySelector("[data-header]").innerHTML = `
  <a class="wordmark" href="index.html" aria-label="Serein home">serein<span>.</span></a>
  <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav"><span>Menu</span><span class="menu-lines" aria-hidden="true"></span></button>
  <nav id="main-nav" aria-label="Main navigation">
    <a href="shop.html" ${["shop.html", "product.html"].includes(page) ? 'aria-current="page"' : ""}>The collection</a>
    <a href="about.html" ${page === "about.html" ? 'aria-current="page"' : ""}>Our story</a>
    <a href="contact.html" ${page === "contact.html" ? 'aria-current="page"' : ""}>Get in touch ${arrow}</a>
  </nav>`;

document.querySelector("[data-footer]").innerHTML = `
  <div class="footer-top"><div><a class="wordmark footer-wordmark" href="index.html">serein<span>.</span></a><p>A feeling, bottled.<br>A little more you.</p></div>
  <div class="footer-links"><div><h2>EXPLORE</h2><a href="shop.html">The collection</a><a href="about.html">Our story</a><a href="contact.html">Get in touch</a></div><div><h2>FIND YOUR FEELING</h2><a href="shop.html?family=Fresh">Fresh &amp; luminous</a><a href="shop.html?family=Floral">Floral &amp; delicate</a><a href="shop.html?family=Woody">Woody &amp; warm</a></div></div>
  <div class="footer-note"><span aria-hidden="true">&#10035;</span><p>For the moments<br>you wish would linger.</p></div></div>
  <div class="footer-bottom"><span>&copy; ${new Date().getFullYear()} Serein. Independent fragrance concept.</span><span>Sample collection &middot; Not available for purchase</span><a href="#main">Back to top &uarr;</a></div>`;

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");
function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
}
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("is-open", open);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener("click", event => {
  if (!event.target.closest(".site-header")) closeMenu();
});
navigation.addEventListener("focusout", event => {
  if (!navigation.contains(event.relatedTarget) && event.relatedTarget !== menuToggle) closeMenu();
});
matchMedia("(min-width: 761px)").addEventListener("change", closeMenu);

function bottle(product) {
  return `<div class="bottle" aria-hidden="true"><div class="bottle-cap"></div><div class="bottle-neck"></div><div class="bottle-glass"><div class="bottle-label"><span class="bottle-brand">serein.</span><span class="bottle-rule"></span><span class="bottle-name">${product.name}</span><span class="bottle-type">EAU DE PARFUM</span><span class="bottle-volume">50 ml &nbsp;/&nbsp; 1.7 fl. oz.</span></div></div></div>`;
}

function card(product) {
  return `<article class="product-card"><a class="product-card-link" href="product.html?scent=${product.id}" aria-label="Discover ${product.name}">
    <div class="product-art color-${product.color}"><span class="product-badge">${product.badge}</span>${bottle(product)}<span class="card-discover">Discover fragrance ${arrow}</span><span class="product-index">N&deg; ${product.number}</span></div>
    <div class="product-card-heading"><h3>${product.name}</h3><span>${arrow}</span></div><p>${product.notes.join(" &middot; ")}</p><span class="product-format">EAU DE PARFUM <span>${product.family}</span></span>
  </a></article>`;
}

const featured = document.querySelector("[data-featured]");
if (featured) featured.innerHTML = products.slice(0, 3).map(card).join("");

const catalog = document.querySelector("[data-catalog]");
if (catalog) {
  const filters = [...document.querySelectorAll("[data-family]")];
  const search = document.querySelector("#scent-search");
  const sort = document.querySelector("#sort-order");
  let family = filters.some(button => button.dataset.family === params.get("family")) ? params.get("family") : "All";
  search.value = params.get("q") || "";
  sort.value = params.get("sort") === "name" ? "name" : "featured";

  function renderCatalog(updateUrl = true) {
    const query = search.value.trim().toLowerCase();
    const matches = products.filter(product =>
      (family === "All" || product.family === family) &&
      [product.name, product.family, ...product.notes, product.top, product.heart, product.base].join(" ").toLowerCase().includes(query)
    );
    if (sort.value === "name") matches.sort((a, b) => a.name.localeCompare(b.name));
    catalog.innerHTML = matches.map(card).join("");
    document.querySelector("#result-count").textContent = `${matches.length} fragrance${matches.length === 1 ? "" : "s"}${family !== "All" ? ` / ${family}` : " / A feeling for every day"}`;
    document.querySelector("#empty-state").hidden = matches.length !== 0;
    filters.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.family === family)));
    if (updateUrl) {
      const url = new URL(location.href);
      family === "All" ? url.searchParams.delete("family") : url.searchParams.set("family", family);
      query ? url.searchParams.set("q", search.value.trim()) : url.searchParams.delete("q");
      sort.value === "featured" ? url.searchParams.delete("sort") : url.searchParams.set("sort", sort.value);
      history.replaceState(null, "", url);
    }
  }
  filters.forEach(button => button.addEventListener("click", () => {
    family = button.dataset.family;
    renderCatalog();
  }));
  search.addEventListener("input", () => renderCatalog());
  sort.addEventListener("change", () => renderCatalog());
  document.querySelector("#reset-filters").addEventListener("click", () => {
    family = "All";
    search.value = "";
    sort.value = "featured";
    renderCatalog();
    search.focus();
  });
  renderCatalog(false);
}

const productPage = document.querySelector("[data-product]");
if (productPage) {
  const product = products.find(item => item.id === params.get("scent"));
  if (!product) {
    document.title = "Fragrance not found | Serein";
    productPage.innerHTML = `<section class="page-intro not-found"><p class="eyebrow">A NOTE OUT OF PLACE</p><h1>This fragrance<br><em>isn't in our collection.</em></h1><p>The link may be incomplete or out of date. Find your next feeling in the collection.</p><a class="button" href="shop.html">Explore all fragrances ${arrow}</a></section>`;
  } else {
    document.title = `${product.name} | Serein`;
    document.querySelector('meta[name="description"]').content = `${product.name}: ${product.mood} Discover ${product.notes.join(", ").toLowerCase()} and enquire with Serein.`;
    productPage.innerHTML = `
      <div class="breadcrumbs"><a href="shop.html">The collection</a><span aria-hidden="true">/</span><span>${product.name}</span></div>
      <section class="product-detail">
        <div class="product-detail-art product-art color-${product.color}"><span class="product-badge">SEREIN / EAU DE PARFUM</span>${product.id === "golden-hour" ? '<img src="assets/golden-hour.svg" width="800" height="920" alt="Golden Hour perfume bottle on sunlit limestone">' : bottle(product)}<span class="detail-art-caption">${product.mood}</span></div>
        <div class="product-detail-copy"><p class="eyebrow">N&deg; ${product.number} &nbsp;/&nbsp; ${product.family.toUpperCase()} COLLECTION</p><h1>${product.name}</h1><p class="product-tagline">${product.tagline}</p><div class="note-pills">${product.notes.map(note => `<span>${note}</span>`).join("")}</div><p>${product.description}</p>
          <fieldset class="size-picker"><legend>YOUR PREFERRED SIZE <span>EAU DE PARFUM</span></legend>${product.sizes.map((size, index) => `<label><input type="radio" name="size" value="${size}" ${index === 1 ? "checked" : ""}><span>${size}</span></label>`).join("")}</fieldset>
          <a class="button product-enquire" id="product-enquire" href="contact.html?product=${product.id}&amp;size=50+ml">Enquire about this fragrance ${arrow}</a><p class="product-disclaimer">A personal conversation, not a checkout.<br>Sample fragrance &amp; sizes. Ask about pricing and availability.</p>
          <div class="product-accordions"><details open><summary>The scent journey <span aria-hidden="true">+</span></summary><dl><div><dt>First impression</dt><dd>${product.top}</dd></div><div><dt>At the heart</dt><dd>${product.heart}</dd></div><div><dt>What lingers</dt><dd>${product.base}</dd></div></dl></details><details><summary>A moment for this scent <span aria-hidden="true">+</span></summary><p>${product.moment}</p></details><details><summary>Before you choose <span aria-hidden="true">+</span></summary><p>Fragrance is personal. Ask about sampling, current sizes, full ingredients, and availability before ordering. All product information here is illustrative concept content.</p></details></div>
        </div>
      </section><section class="section related-section"><div class="section-heading"><div><p class="eyebrow">KEEP EXPLORING</p><h2>Another side <em>of you.</em></h2></div><a class="text-link" href="shop.html">The full collection ${arrow}</a></div><div class="product-grid">${products.filter(item => item.id !== product.id).slice(0, 3).map(card).join("")}</div></section>`;
    document.querySelectorAll('input[name="size"]').forEach(input => input.addEventListener("change", () => {
      const query = new URLSearchParams({ product: product.id, size: input.value });
      document.querySelector("#product-enquire").href = `contact.html?${query}`;
    }));
  }
}

const form = document.querySelector("#enquiry-form");
if (form) {
  const select = document.querySelector("#enquiry-product");
  products.forEach(product => select.add(new Option(product.name, product.id)));
  const chosenProduct = products.find(product => product.id === params.get("product"));
  const topic = document.querySelector("#enquiry-topic");
  if ([...topic.options].some(option => option.value === params.get("topic"))) topic.value = params.get("topic");
  if (chosenProduct) {
    select.value = chosenProduct.id;
    topic.value = "Product enquiry";
    const size = chosenProduct.sizes.includes(params.get("size")) ? ` (${params.get("size")})` : "";
    form.elements.message.value = `I'd love to know more about ${chosenProduct.name}${size}. Please share pricing and availability.`;
  }
  if (brand.contactEmail) {
    const address = document.querySelector("[data-contact-address]");
    const link = document.createElement("a");
    link.href = `mailto:${brand.contactEmail}`;
    link.textContent = brand.contactEmail;
    address.replaceChildren(link);
    document.querySelector("#form-explanation").textContent = "Prepare your message, then open your email app to send it. This website does not send or store your details.";
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    for (const fieldName of ["name", "message"]) {
      const field = form.elements[fieldName];
      if (!field.value.trim() || (fieldName === "message" && field.value.trim().length < 10)) {
        field.setCustomValidity(fieldName === "name" ? "Please enter your name." : "Please enter a message of at least 10 non-padding characters.");
        field.reportValidity();
        field.addEventListener("input", () => field.setCustomValidity(""), { once: true });
        return;
      }
    }
    const values = new FormData(form);
    const product = products.find(item => item.id === values.get("product"));
    const subject = `Serein enquiry: ${values.get("topic")}${product ? ` / ${product.name}` : ""}`;
    const body = `Hello Serein,\n\n${String(values.get("message")).trim()}\n\nFragrance: ${product ? product.name : "Still exploring"}\nTopic: ${values.get("topic")}\n\nFrom: ${String(values.get("name")).trim()}\nEmail: ${values.get("email")}`;
    document.querySelector("#enquiry-draft").value = `${subject}\n\n${body}`;
    document.querySelector("#enquiry-result").hidden = false;
    document.querySelector("#copy-status").textContent = "";
    if (brand.contactEmail) {
      const emailLink = document.querySelector("#email-draft");
      emailLink.hidden = false;
      emailLink.href = `mailto:${brand.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      document.querySelector("#draft-status").textContent = "Nothing has been sent yet. Open your email app and send your message there, or copy this draft.";
    }
    document.querySelector("#draft-heading").focus();
  });
  form.querySelector('button[type="submit"]').disabled = false;
  form.addEventListener("input", () => {
    document.querySelector("#enquiry-result").hidden = true;
  });
  document.querySelector("#copy-draft").addEventListener("click", async () => {
    const draft = document.querySelector("#enquiry-draft");
    const status = document.querySelector("#copy-status");
    if (!navigator.clipboard?.writeText) {
      draft.focus();
      draft.select();
      status.textContent = "Clipboard access isn't available. The draft is selected; please copy it manually.";
      return;
    }
    try {
      await navigator.clipboard.writeText(draft.value);
      status.textContent = "Draft copied. Nothing has been sent.";
    } catch (error) {
      console.error("Could not copy the enquiry draft:", error);
      draft.focus();
      draft.select();
      status.textContent = "Your browser blocked clipboard access. The draft is selected; please copy it manually.";
    }
  });
}
