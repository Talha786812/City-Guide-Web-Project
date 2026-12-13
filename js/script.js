// Pure Vanilla JavaScript (DOM Manipulation Only) for Kyoto City Guide

const ATTRACTIONS = [
  {
    id: "fushimi-inari",
    name: "Fushimi Inari Taisha",
    category: "Landmark",
    area: "Fushimi Ward",
    featured: true,
    image: "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=900&q=80",
    alt: "Rows of vermilion torii gates along a forested path at Fushimi Inari Shrine in Kyoto",
    shortDesc: "Iconic mountain shrine famous for thousands of vermilion torii gates winding up Mount Inari.",
    hours: "Open 24 hours daily",
    bestTime: "Early morning (before 8:00 AM) for quieter trails",
    entry: "Free admission",
    visitorTip: "Wear comfortable walking shoes if hiking past the main viewpoint."
  },
  {
    id: "kinkaku-ji",
    name: "Kinkaku-ji (Golden Pavilion)",
    category: "Culture",
    area: "Kita Ward",
    featured: true,
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=900&q=80",
    alt: "Gold-leaf pavilion reflecting on a calm pond surrounded by pine trees in Kyoto",
    shortDesc: "Zen Buddhist temple covered in shimmering gold leaf beside a serene mirror pond.",
    hours: "9:00 AM - 5:00 PM daily",
    bestTime: "Late afternoon when sunlight hits the gold facade",
    entry: "Small entry ticket required at gate",
    visitorTip: "Follow the one-way garden loop for the best pond reflections."
  },
  {
    id: "arashiyama-grove",
    name: "Arashiyama Bamboo Grove",
    category: "Park",
    area: "Arashiyama",
    featured: true,
    image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=900&q=80",
    alt: "Tall green bamboo stalks towering above a walking path in Arashiyama, Kyoto",
    shortDesc: "Towering emerald bamboo stalks creating a peaceful natural corridor on Kyoto's western edge.",
    hours: "Open 24 hours daily",
    bestTime: "Early morning before tour groups arrive",
    entry: "Free public pathway",
    visitorTip: "Pair your walk with nearby Tenryu-ji Temple and river views."
  },
  {
    id: "nishiki-market",
    name: "Nishiki Market",
    category: "Food",
    area: "Nakagyo Ward",
    featured: false,
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
    alt: "Bustling covered market street with local food stalls and visitors",
    shortDesc: "Lively five-block covered food street known as Kyoto's Kitchen for snacks and local specialties.",
    hours: "Most stalls open 9:30 AM - 5:30 PM",
    bestTime: "Mid-morning to early afternoon",
    entry: "Free entry; pay per tasting item",
    visitorTip: "Carry cash and follow stall rules on eating while walking."
  },
  {
    id: "kyoto-national-museum",
    name: "Kyoto National Museum",
    category: "Museum",
    area: "Higashiyama",
    featured: false,
    image: "https://images.unsplash.com/photo-1513407030578-876731d770ae?auto=format&fit=crop&w=900&q=80",
    alt: "Traditional Japanese architectural details and cultural heritage landmark",
    shortDesc: "Showcases traditional Japanese paintings, ceramics, sculptures, and historical artifacts.",
    hours: "9:30 AM - 5:00 PM (Closed Mondays)",
    bestTime: "Weekday mornings",
    entry: "Standard museum admission applies",
    visitorTip: "Check seasonal special exhibitions before visiting."
  },
  {
    id: "gion-hanamikoji",
    name: "Gion & Hanamikoji District",
    category: "Culture",
    area: "Gion, Higashiyama",
    featured: false,
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80",
    alt: "Traditional wooden machiya streetscape in Kyoto at dusk",
    shortDesc: "Historic wooden teahouses and cobbled lanes preserving traditional arts and evening charm.",
    hours: "Streets open daily; shops vary by venue",
    bestTime: "Dusk for warm lantern atmosphere",
    entry: "Free street stroll",
    visitorTip: "Respect private alleys and photography rules in designated areas."
  }
];

const STORAGE_KEY = "kyoto_favourite_ids_v1";

function getFavourites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveFavourites(ids) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  updateFavCounterUI();
}

function toggleFavourite(id) {
  const current = getFavourites();
  const exists = current.includes(id);
  const updated = exists ? current.filter((item) => item !== id) : [...current, id];
  saveFavourites(updated);
  return !exists;
}

function updateFavCounterUI() {
  const count = getFavourites().length;
  document.querySelectorAll("[data-fav-count]").forEach((el) => {
    el.textContent = String(count);
  });
}

function setupNavigation() {
  const toggleBtn = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");
  if (!toggleBtn || !menu) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

function openDetailModal(attractionId) {
  const item = ATTRACTIONS.find((a) => a.id === attractionId);
  const backdrop = document.querySelector("[data-detail-modal]");
  if (!item || !backdrop) return;

  backdrop.querySelector("[data-modal-title]").textContent = item.name;
  backdrop.querySelector("[data-modal-category]").textContent = `${item.category} • ${item.area}`;
  backdrop.querySelector("[data-modal-desc]").textContent = item.shortDesc;
  backdrop.querySelector("[data-modal-hours]").textContent = item.hours;
  backdrop.querySelector("[data-modal-best]").textContent = item.bestTime;
  backdrop.querySelector("[data-modal-entry]").textContent = item.entry;
  backdrop.querySelector("[data-modal-tip]").textContent = item.visitorTip;

  backdrop.classList.add("is-open");
  backdrop.setAttribute("aria-hidden", "false");
  backdrop.querySelector("[data-modal-close]").focus();
}

function closeDetailModal() {
  const backdrop = document.querySelector("[data-detail-modal]");
  if (!backdrop) return;
  backdrop.classList.remove("is-open");
  backdrop.setAttribute("aria-hidden", "true");
}

function setupModalEvents() {
  const backdrop = document.querySelector("[data-detail-modal]");
  if (!backdrop) return;

  backdrop.querySelector("[data-modal-close]").addEventListener("click", closeDetailModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeDetailModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("is-open")) {
      closeDetailModal();
    }
  });
}

function createAttractionCard(item, favIds, onFavChange) {
  const isFav = favIds.includes(item.id);
  const article = document.createElement("article");
  article.className = "card";
  article.dataset.category = item.category;

  article.innerHTML = `
    <img src="${item.image}" alt="${item.alt}" loading="lazy">
    <div class="card-body">
      <div class="card-meta">
        <span class="tag">${item.category}</span>
        <span class="area-label">${item.area}</span>
      </div>
      <h3>${item.name}</h3>
      <p>${item.shortDesc}</p>
      <div class="btn-group">
        <button type="button" class="btn btn-secondary" data-view-id="${item.id}">View Details</button>
        <button type="button" class="btn btn-primary btn-fav ${isFav ? "is-saved" : ""}" data-fav-id="${item.id}" aria-pressed="${isFav}">
          ${isFav ? "Saved in Favourites" : "Add to Favourites"}
        </button>
      </div>
    </div>
  `;

  article.querySelector("[data-view-id]").addEventListener("click", () => openDetailModal(item.id));
  article.querySelector("[data-fav-id]").addEventListener("click", () => {
    toggleFavourite(item.id);
    if (typeof onFavChange === "function") onFavChange();
  });

  return article;
}

function initFeaturedPage() {
  const container = document.querySelector("[data-featured-grid]");
  if (!container) return;

  const render = () => {
    const favIds = getFavourites();
    container.innerHTML = "";
    ATTRACTIONS.filter((a) => a.featured).forEach((item) => {
      container.appendChild(createAttractionCard(item, favIds, render));
    });
  };
  render();
}

function initAttractionsPage() {
  const grid = document.querySelector("[data-attractions-grid]");
  const searchInput = document.querySelector("[data-search-input]");
  const filterBtns = document.querySelectorAll("[data-filter-category]");
  const emptyNote = document.querySelector("[data-no-results]");
  if (!grid) return;

  let activeCategory = "All";

  const renderList = () => {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const favIds = getFavourites();

    const filtered = ATTRACTIONS.filter((item) => {
      const matchesCat = activeCategory === "All" || item.category === activeCategory;
      const matchesText =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.area.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.shortDesc.toLowerCase().includes(query);
      return matchesCat && matchesText;
    });

    grid.innerHTML = "";
    filtered.forEach((item) => {
      grid.appendChild(createAttractionCard(item, favIds, renderList));
    });

    if (emptyNote) emptyNote.hidden = filtered.length > 0;
  };

  if (searchInput) searchInput.addEventListener("input", renderList);

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.filterCategory;
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderList();
    });
  });

  renderList();
}

function initFavouritesPage() {
  const grid = document.querySelector("[data-favourites-grid]");
  const emptyState = document.querySelector("[data-fav-empty]");
  if (!grid) return;

  const renderFavs = () => {
    const favIds = getFavourites();
    const savedItems = ATTRACTIONS.filter((item) => favIds.includes(item.id));
    updateFavCounterUI();

    grid.innerHTML = "";
    if (emptyState) emptyState.hidden = savedItems.length > 0;

    savedItems.forEach((item) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <img src="${item.image}" alt="${item.alt}" loading="lazy">
        <div class="card-body">
          <div class="card-meta">
            <span class="tag">${item.category}</span>
            <span class="area-label">${item.area}</span>
          </div>
          <h3>${item.name}</h3>
          <p>${item.shortDesc}</p>
          <div class="btn-group">
            <button type="button" class="btn btn-secondary" data-view-id="${item.id}">View Details</button>
            <button type="button" class="btn btn-primary" data-remove-id="${item.id}">Remove</button>
          </div>
        </div>
      `;

      card.querySelector("[data-view-id]").addEventListener("click", () => openDetailModal(item.id));
      card.querySelector("[data-remove-id]").addEventListener("click", () => {
        toggleFavourite(item.id);
        renderFavs();
      });

      grid.appendChild(card);
    });
  };

  renderFavs();
}

function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const nameInput = form.querySelector("#full-name");
  const emailInput = form.querySelector("#email");
  const msgInput = form.querySelector("#message");
  const successBox = document.querySelector("[data-form-success]");

  const setError = (input, message) => {
    const errEl = form.querySelector(`[data-error-for="${input.id}"]`);
    if (errEl) errEl.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const msgVal = msgInput.value.trim();

    if (nameVal.length < 2) {
      setError(nameInput, "Please enter your full name (at least 2 characters).");
      valid = false;
    } else {
      setError(nameInput, "");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailVal)) {
      setError(emailInput, "Please enter a valid email address.");
      valid = false;
    } else {
      setError(emailInput, "");
    }

    if (msgVal.length < 10) {
      setError(msgInput, "Please enter a message of at least 10 characters.");
      valid = false;
    } else {
      setError(msgInput, "");
    }

    if (valid && successBox) {
      successBox.hidden = false;
      successBox.textContent = `Thank you, ${nameVal}! Your Kyoto travel enquiry has been submitted.`;
      form.reset();
    } else if (successBox) {
      successBox.hidden = true;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  setupModalEvents();
  updateFavCounterUI();
  initFeaturedPage();
  initAttractionsPage();
  initFavouritesPage();
  initContactForm();
});
