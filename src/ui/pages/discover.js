import { mountProductCardInteractions, productCard } from "../components";

const INITIAL_COUNT = 12;
const APPEND_COUNT = 8;

const CATEGORY_LABELS = {
  tshirt: "T-Shirt",
  sweatshirt: "Sweatshirt",
  atlet: "Atlet",
  sapka: "\u015eapka",
  bere: "Bere",
  aksesuar: "Aksesuar",
};

function getFeedMeta(tag, category) {
  if (category) {
    return {
      title: `${CATEGORY_LABELS[category]} Koleksiyonu`,
      subtitle: "Ürün tipine göre seçili ürünler.",
    };
  }
  if (tag === "new") {
    return {
      title: "Yeni Drop / Fresh",
      subtitle: "Son eklenen ürünler ve yeni sezon seçimi.",
    };
  }
  if (tag === "bestseller") {
    return {
      title: "En Çok Satanlar / Top Picks",
      subtitle: "Topluluğun en çok tercih ettiği ürünler.",
    };
  }
  return {
    title: "Keşfet Feed",
    subtitle: "Tüm koleksiyonlardan seçili ürünler.",
  };
}

function getTaggedProducts(products, tag) {
  return products.filter((product) => (product.tags || []).includes(tag));
}

function getCategorizedProducts(products, category) {
  return products.filter((product) => product.type === category);
}

export function renderDiscoverPage({ store, query }) {
  const section = document.createElement("section");
  const normalizedTag = String(query?.tag || "").toLowerCase();
  const activeTag = normalizedTag === "new" || normalizedTag === "bestseller" ? normalizedTag : "";
  const normalizedCategory = String(query?.type || query?.category || "").toLowerCase();
  const activeCategory = CATEGORY_LABELS[normalizedCategory] ? normalizedCategory : "";
  const feedMeta = getFeedMeta(activeTag, activeCategory);

  const modelMap = new Map(store.models.map((model) => [model.slug, model.name]));
  let visibleCount = 0;

  section.innerHTML = `
    <div class="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <header class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stroke bg-surface-900/70 p-4">
        <div>
          <p class="text-xs uppercase tracking-[0.22em] text-accent-gold">Keşfet Feed</p>
          <h1 class="text-2xl font-bold sm:text-3xl">${feedMeta.title}</h1>
          <p class="text-sm text-text-muted">${feedMeta.subtitle}</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <a href="#/discover" class="rounded-xl border px-4 py-2 text-sm transition ${
            !activeTag && !activeCategory
              ? "border-accent-gold bg-accent-gold/10 text-text-primary shadow-glow"
              : "border-stroke hover:border-accent-bronze hover:shadow-glow"
          }">Tümü</a>
          <a href="#/discover?tag=new" class="rounded-xl border px-4 py-2 text-sm transition ${
            activeTag === "new" && !activeCategory
              ? "border-accent-gold bg-accent-gold/10 text-text-primary shadow-glow"
              : "border-stroke hover:border-accent-bronze hover:shadow-glow"
          }">Yeni</a>
          <a href="#/discover?tag=bestseller" class="rounded-xl border px-4 py-2 text-sm transition ${
            activeTag === "bestseller" && !activeCategory
              ? "border-accent-gold bg-accent-gold/10 text-text-primary shadow-glow"
              : "border-stroke hover:border-accent-bronze hover:shadow-glow"
          }">Çok Satan</a>
          ${
            activeCategory
              ? `<a href="#/discover" class="rounded-xl border border-accent-gold bg-accent-gold/10 px-4 py-2 text-sm text-text-primary shadow-glow">Seçili filtre: ${CATEGORY_LABELS[activeCategory]}</a>`
              : ""
          }
        </div>
      </header>
      <div data-grid class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"></div>
      <div class="mt-12 flex justify-center">
        <button data-more class="rounded-xl border border-accent-bronze bg-accent-bronze/15 px-5 py-2.5 text-sm font-semibold transition hover:shadow-glow">Daha Fazla Getir</button>
      </div>
    </div>
  `;

  const grid = section.querySelector("[data-grid]");
  const moreButton = section.querySelector("[data-more]");

  function getSourceProducts() {
    let source = [...store.products];
    if (activeTag) {
      source = getTaggedProducts(source, activeTag);
    }
    if (activeCategory) {
      source = getCategorizedProducts(source, activeCategory);
    }
    return source;
  }

  function renderFeed() {
    const source = getSourceProducts();
    const items = source.slice(0, visibleCount);
    if (!source.length) {
      grid.innerHTML =
        '<p class="col-span-full rounded-2xl border border-dashed border-stroke p-8 text-center text-text-muted">Bu filtre için ürün bulunamadı.</p>';
      moreButton.classList.add("hidden");
      return;
    }
    grid.innerHTML = items
      .map((product) => productCard(product, modelMap.get(product.modelSlug) || ""))
      .join("");
    moreButton.classList.toggle("hidden", visibleCount >= source.length);
  }

  function appendProducts(amount = APPEND_COUNT, reset = false) {
    const source = getSourceProducts();
    if (reset) {
      visibleCount = 0;
    }
    visibleCount = Math.min(source.length, visibleCount + (reset ? INITIAL_COUNT : amount));
    renderFeed();
  }

  function handleAppend() {
    if (!section.isConnected || activeTag || activeCategory) {
      window.removeEventListener("discover:append", handleAppend);
      return;
    }
    appendProducts(APPEND_COUNT, false);
  }

  moreButton.addEventListener("click", () => appendProducts(APPEND_COUNT, false));
  window.addEventListener("discover:append", handleAppend);

  appendProducts(INITIAL_COUNT, true);
  mountProductCardInteractions(section, { store });
  return section;
}


