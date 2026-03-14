import { formatTRY } from "../utils/money";
import { createSizePickerModal } from "../utils/modal";
import { getProductImages, serializeImageChain } from "../utils/images";

const typeMap = {
  tshirt: "T-Shirt",
  sweatshirt: "Sweatshirt",
  atlet: "Atlet",
  bere: "Bere",
  sapka: "Şapka",
  aksesuar: "Aksesuar",
  new: "Yeni Gelenler",
  bestsellers: "Çok Satanlar",
  sale: "İndirim",
};

const categories = [
  { slug: "tshirt", title: "T-Shirt", desc: "Günlük premium kesim", icon: "shirt" },
  { slug: "sweatshirt", title: "Sweatshirt", desc: "Yüksek gramaj rahatlık", icon: "layers" },
  { slug: "atlet", title: "Atlet", desc: "Antrenman odaklı form", icon: "bolt" },
  { slug: "bere", title: "Bere", desc: "Kış sezonu tamamlayıcı", icon: "beanie" },
  { slug: "sapka", title: "Şapka", desc: "Sokak stili vurgu", icon: "cap" },
  { slug: "aksesuar", title: "Aksesuar", desc: "Tamamlayıcı seçimler", icon: "spark" },
];

const quickLinks = [
  { href: "#/discover?tag=new", label: "Yeni Gelenler", icon: "spark" },
  { href: "#/discover?tag=bestseller", label: "Çok Satanlar", icon: "flame" },
  { href: "#/discover", label: "Tüm Ürünler", icon: "tag" },
];

const pillBaseClass =
  "nav-underline relative z-[60] inline-flex min-h-[44px] min-w-[5.2rem] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-stroke bg-surface-900/82 px-2.5 py-2 font-body text-[11px] uppercase leading-tight tracking-[0.08em] text-text-muted transition duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/80 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-950 hover:-translate-y-px hover:border-accent-gold/80 hover:bg-[rgba(215,181,106,0.1)] hover:text-text-primary hover:shadow-[0_0_0_1px_rgba(237,197,122,0.26),0_0_14px_rgba(237,197,122,0.12)] active:translate-y-0 active:shadow-[inset_0_0_0_1px_rgba(237,197,122,0.28),0_0_10px_rgba(237,197,122,0.09)]";

const cardImageIndexByRoot = new WeakMap();

export function getNavPillClass(extra = "") {
  return `${pillBaseClass} ${extra}`.trim();
}

export function navPillLink({ label, href, key, extraClass = "" }) {
  return `<a data-nav-pill data-nav-key="${key}" href="${href}" class="${getNavPillClass(extraClass)}">${label}</a>`;
}

export function icon(name, className = "h-5 w-5") {
  const icons = {
    search: '<path d="m21 21-4.35-4.35"/><circle cx="11" cy="11" r="7"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.8-3.2 5.2-5 8-5s6.2 1.8 8 5"/>',
    cart: '<circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M3 4h2l2.6 11.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.4L22 7H7"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m13 5 7 7-7 7"/>',
    shield: '<path d="M12 3 5 6v6c0 4.5 3 7.9 7 9 4-1.1 7-4.5 7-9V6l-7-3Z"/>',
    truck: '<path d="M10 17h4"/><path d="M1 3h15v12H1z"/><path d="M16 8h4l3 3v4h-7z"/><circle cx="5.5" cy="17.5" r="1.5"/><circle cx="18.5" cy="17.5" r="1.5"/>',
    check: '<path d="m4 12 5 5 11-11"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronLeft: '<path d="m15 6-6 6 6 6"/>',
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    menu: '<path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    shirt: '<path d="m7 5 2.5 2h5L17 5l4 3-2 4h-2v8H7v-8H5L3 8l4-3Z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 18 9 5 9-5"/>',
    bolt: '<path d="m13 2-7 12h5l-1 8 8-12h-5l1-8Z"/>',
    beanie: '<path d="M5 11a7 7 0 1 1 14 0v6H5v-6Z"/><path d="M5 14h14"/>',
    cap: '<path d="M4 15c0-3.5 3.5-6 8-6 4 0 7 2.2 8 5.3"/><path d="M4 15h16"/><path d="M4 15c0 2 2 3 4 3h4"/>',
    spark: '<path d="m12 3 1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z"/>',
    flame: '<path d="M12 22c4 0 7-2.8 7-6.5 0-5.6-5-7-4-12-4 2-7 5.2-7 9.2 0 2.2 1.2 3.5 1.2 3.5S6 15 6 11c-3 2.7-4 5-4 7 0 2.3 1.9 4 4.2 4H12Z"/>',
    tag: '<path d="M20 10 10 20l-7-7V4h9l8 8Z"/><circle cx="7.5" cy="7.5" r="1"/>',
    gift: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13"/><path d="M3 12h18"/><path d="M12 8H7.5a2.5 2.5 0 1 1 0-5C10 3 12 8 12 8Z"/><path d="M12 8h4.5a2.5 2.5 0 1 0 0-5C14 3 12 8 12 8Z"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    whatsapp:
      '<path d="M21 11.5A9.5 9.5 0 0 1 6.1 19.2L3 20l.8-3.1A9.5 9.5 0 1 1 21 11.5Z"/><path d="M8.7 8.3c.2-.5.4-.5.8-.5h.6c.2 0 .4 0 .6.5.2.5.8 1.8.9 1.9.1.2.1.4 0 .5l-.4.5c-.1.1-.2.2-.1.4.1.2.5.9 1.2 1.4.9.8 1.6 1 1.8 1.1.2.1.4.1.5-.1l.6-.7c.1-.2.3-.2.5-.1.2.1 1.5.7 1.8.8.2.1.4.2.4.3 0 .1 0 .8-.3 1.2-.3.4-1.1.7-1.5.8-.4.1-.8.1-1.4 0-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1-1.4-1-2.7 0-1.3.7-1.9.9-2.1Z"/>',
  };
  return `
    <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true">
      ${icons[name] || ""}
    </svg>
  `;
}

export function typeLabel(type) {
  return typeMap[type] || type;
}

function modelDotClass(accent) {
  return accent === "bronze" ? "bg-accent-bronze" : "bg-accent-gold";
}

function badgeFor(product) {
  const total = (product.variants || []).reduce((sum, variant) => sum + variant.stock, 0);
  if (total <= 8) return "Stok Az";
  const badge = String(product.badge || "").toLowerCase();
  if (badge.includes("yeni")) return "Yeni";
  if (badge.includes("cok") || badge.includes("çok")) return "Çok Satan";
  if (product.priceTRY <= 699) return "İndirim";
  return "Yeni";
}

function getImageList(product) {
  return getProductImages(product, 2);
}

function getImageSrc(images, index) {
  if (!images.length) return "";
  const normalizedIndex = ((index % images.length) + images.length) % images.length;
  return images[normalizedIndex];
}

function parseSerializedChain(serialized) {
  return String(serialized || "")
    .split(",")
    .map((token) => {
      if (!token) return "";
      try {
        return decodeURIComponent(token);
      } catch {
        return "";
      }
    })
    .map((url) => String(url || "").trim())
    .filter(Boolean);
}

function getCardImages(card, product) {
  const currentLayer = card.querySelector("[data-image-current]");
  const chain = parseSerializedChain(currentLayer?.dataset.imageChain || "");
  if (chain.length) return chain;
  return getImageList(product);
}

function ensureCardState(root) {
  if (!cardImageIndexByRoot.has(root)) {
    cardImageIndexByRoot.set(root, new Map());
  }
  return cardImageIndexByRoot.get(root);
}

function renderCardImage(card, images, index) {
  const currentLayer = card.querySelector("[data-image-current]");
  if (!currentLayer) return;
  currentLayer.src = getImageSrc(images, index);
  const indicator = card.querySelector("[data-image-indicator]");
  if (indicator) {
    indicator.textContent = `${index + 1}/${images.length}`;
  }
}

function crossfadeCardImage(card, images, index) {
  const currentLayer = card.querySelector("[data-image-current]");
  const nextLayer = card.querySelector("[data-image-next]");
  if (!currentLayer || !nextLayer) return;

  nextLayer.src = getImageSrc(images, index);
  nextLayer.style.display = "";
  nextLayer.classList.remove("opacity-100", "scale-100");
  nextLayer.classList.add("opacity-0", "scale-[1.01]");
  requestAnimationFrame(() => {
    currentLayer.classList.add("opacity-0");
    nextLayer.classList.remove("opacity-0", "scale-[1.01]");
    nextLayer.classList.add("opacity-100", "scale-100");
  });

  window.setTimeout(() => {
    currentLayer.src = nextLayer.src;
    currentLayer.classList.remove("opacity-0");
    nextLayer.style.display = "none";
    nextLayer.classList.remove("opacity-100", "scale-100");
    nextLayer.classList.add("opacity-0", "scale-[1.01]");
  }, 340);

  const indicator = card.querySelector("[data-image-indicator]");
  if (indicator) indicator.textContent = `${index + 1}/${images.length}`;
}

function canUseSingleSize(product) {
  const available = (product.variants || []).filter((variant) => variant.stock > 0);
  return available.length <= 1;
}

export function mountProductCardInteractions(root, { store }) {
  if (!root || root.dataset.cardMounted === "true") return;
  root.dataset.cardMounted = "true";
  const indexState = ensureCardState(root);

  root.addEventListener("click", (event) => {
    const galleryButton = event.target.closest("[data-gallery-dir]");
    if (galleryButton) {
      event.preventDefault();
      event.stopPropagation();
      const card = galleryButton.closest("[data-product-card]");
      if (!card) return;
      const productId = card.dataset.productId;
      const product = store.getProductById(productId);
      if (!product) return;
      const current = indexState.get(productId) || 0;
      const direction = Number(galleryButton.dataset.galleryDir);
      const images = getCardImages(card, product);
      if (!images.length) return;
      const next =
        ((current + direction) % images.length + images.length) % images.length;
      indexState.set(productId, next);
      crossfadeCardImage(card, images, next);
      return;
    }

    const quickAdd = event.target.closest("[data-quick-add]");
    if (quickAdd) {
      event.preventDefault();
      event.stopPropagation();
      const product = store.getProductById(quickAdd.dataset.quickAdd);
      if (!product) return;

      if (canUseSingleSize(product)) {
        const firstAvailable = product.variants.find((variant) => variant.stock > 0)?.size || product.defaultSize || "STD";
        store.addToCart({ productId: product.id, qty: 1, selectedSize: firstAvailable });
        return;
      }

      createSizePickerModal({
        product,
        onConfirm(size) {
          store.addToCart({ productId: product.id, qty: 1, selectedSize: size });
        },
      });
      return;
    }

    const cardNav = event.target.closest("[data-card-nav]");
    if (cardNav) {
      event.preventDefault();
      const productId = cardNav.dataset.cardNav;
      if (productId) window.location.hash = `#/product/${productId}`;
    }
  });

  root.addEventListener("keydown", (event) => {
    const cardNav = event.target.closest("[data-card-nav]");
    if (!cardNav) return;
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    const productId = cardNav.dataset.cardNav;
    if (productId) window.location.hash = `#/product/${productId}`;
  });

  root.querySelectorAll("[data-product-card]").forEach((card) => {
    const product = store.getProductById(card.dataset.productId);
    if (!product) return;
    const images = getCardImages(card, product);
    if (!images.length) return;
    const current = (indexState.get(product.id) || 0) % images.length;
    indexState.set(product.id, current);
    renderCardImage(card, images, current);
  });
}

export function createMegaMenu({ models, featuredProducts }) {
  const desktopControls = `
    ${navPillLink({ label: "Keşfet", href: "#/discover", key: "discover", extraClass: "hover:!translate-y-0" })}
    <button type="button" data-menu-trigger="collections" aria-expanded="false" aria-controls="collections-panel" class="${getNavPillClass("hover:!translate-y-0")}">
      Koleksiyonlar ${icon("chevronDown", "h-4 w-4")}
    </button>
    <button type="button" data-menu-trigger="categories" aria-expanded="false" aria-controls="categories-panel" class="${getNavPillClass("hover:!translate-y-0")}">
      Kategoriler ${icon("chevronDown", "h-4 w-4")}
    </button>
    ${navPillLink({ label: "Yeni", href: "#/discover?tag=new", key: "new", extraClass: "hover:!translate-y-0" })}
    ${navPillLink({ label: "Çok Satan", href: "#/discover?tag=bestseller", key: "bestseller", extraClass: "hover:!translate-y-0" })}
  `;

  const collectionsPanel = `
    <div id="collections-panel" data-menu-panel="collections" role="menu" aria-label="Koleksiyonlar" class="dropdownPanel invisible pointer-events-none absolute left-0 top-[calc(100%+10px)] z-[60] w-[min(92vw,22rem)] rounded-2xl border border-stroke bg-surface-900/95 p-3 opacity-0 shadow-card backdrop-blur-md transition-all duration-160 ease-out">
      <div aria-hidden="true" class="absolute -top-[10px] left-0 right-0 h-[10px]"></div>
      <p class="px-2 pb-2 text-xs uppercase tracking-[0.2em] text-text-muted">Koleksiyonlar</p>
      <div class="space-y-1">
        ${models
          .map(
            (model) => `
          <a data-menu-link href="#/model/${model.slug}" class="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-text-muted transition hover:bg-surface-850 hover:text-text-primary">
            <span class="h-2.5 w-2.5 rounded-full ${modelDotClass(model.accent)}"></span>
            <span>${model.name}</span>
          </a>
        `,
          )
          .join("")}
      </div>
    </div>
  `;

  const categoriesPanel = `
    <div id="categories-panel" data-menu-panel="categories" role="menu" aria-label="Kategoriler" class="dropdownPanel invisible pointer-events-none absolute left-1/2 top-[calc(100%+10px)] z-[60] w-[900px] max-w-[90vw] -translate-x-1/2 rounded-2xl border border-stroke bg-surface-900/95 p-5 opacity-0 shadow-card backdrop-blur-md transition-all duration-160 ease">
      <div aria-hidden="true" class="absolute -top-[10px] left-0 right-0 h-[10px]"></div>
      <div class="grid gap-5 lg:grid-cols-[2fr_1fr_1.15fr]">
        <section>
          <p class="mb-3 text-xs uppercase tracking-[0.14em] text-text-muted">Kategoriler</p>
          <div class="grid gap-3 sm:grid-cols-2">
            ${categories
              .map(
                (category) => `
              <a data-menu-link href="#/collections?type=${category.slug}" class="group rounded-xl border border-stroke bg-bg-900/80 p-3 transition hover:-translate-y-0.5 hover:border-accent-bronze hover:shadow-glow">
                <div class="flex items-start gap-3">
                  <span class="mt-0.5 text-accent-gold">${icon(category.icon, "h-4 w-4")}</span>
                  <span>
                    <span class="block text-sm font-medium">${category.title}</span>
                    <span class="mt-0.5 block text-xs text-text-muted">${category.desc}</span>
                  </span>
                </div>
              </a>
            `,
              )
              .join("")}
          </div>
        </section>
        <section>
          <p class="mb-3 text-xs uppercase tracking-[0.14em] text-text-muted">Hızlı Bağlantılar</p>
          <div class="space-y-2">
            ${quickLinks
              .map(
                (link) => `
              <a data-menu-link href="${link.href}" class="flex items-center gap-2 rounded-xl border border-stroke bg-bg-900/80 px-3 py-2 text-sm text-text-muted transition hover:border-stroke-soft hover:text-text-primary">
                ${icon(link.icon, "h-4 w-4")} ${link.label}
              </a>
            `,
              )
              .join("")}
          </div>
        </section>
        <section>
          <p class="mb-3 text-xs uppercase tracking-[0.14em] text-text-muted">Öne Çıkan</p>
          <div class="space-y-3">
            ${featuredProducts
              .map((product) => {
                const imageList = getImageList(product);
                const imageChain = serializeImageChain(imageList);
                const imageOne = getImageSrc(imageList, 0);
                return `
              <a data-menu-link href="#/product/${product.id}" class="block rounded-xl border border-stroke bg-bg-900/80 p-3 transition hover:border-stroke-soft">
                <div class="flex gap-3">
                  <div class="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-stroke-soft bg-bg-900/70">
                    <img src="${imageOne}" data-image-chain="${imageChain}" alt="${product.name}" class="h-full w-full object-cover" loading="lazy" />
                  </div>
                  <div class="min-w-0">
                    <p class="truncate text-sm font-medium">${product.name}</p>
                    <p class="mt-1 text-sm text-accent-gold">${formatTRY(product.priceTRY)}</p>
                  </div>
                </div>
              </a>
            `;
              })
              .join("")}
          </div>
        </section>
      </div>
    </div>
  `;

  const mobileMenu = `
    <div data-mobile-drawer-backdrop class="lg:hidden fixed inset-x-0 bottom-0 top-14 z-[40] bg-black/60 opacity-0 invisible pointer-events-none transition-opacity duration-200"></div>
    <aside data-mobile-menu class="lg:hidden fixed left-0 top-14 z-[50] flex h-[calc(100dvh-56px)] w-[min(85vw,320px)] flex-col border-r border-stroke bg-surface-900 p-4 shadow-[0_24px_64px_rgba(0,0,0,0.65)] -translate-x-full opacity-0 pointer-events-none transition-all duration-200 ease-out">
      <div class="flex items-center justify-between border-b border-stroke pb-3">
        <p class="text-xs uppercase tracking-[0.2em] text-accent-gold">MENÜ</p>
        <button type="button" data-mobile-drawer-close class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stroke text-text-primary transition hover:border-accent-gold/70" aria-label="Menüyü kapat">
          ${icon("close", "h-4 w-4")}
        </button>
      </div>

      <div class="mt-4 space-y-5 overflow-y-auto pb-6 pr-1 scrollbar-thin">
        <section class="space-y-2">
          <label class="block text-xs uppercase tracking-[0.12em] text-text-muted">Ara</label>
          <input
            data-mobile-menu-search
            type="text"
            class="w-full rounded-xl border border-stroke bg-bg-900/80 px-3 py-2.5 text-sm outline-none focus:border-accent-gold"
            placeholder="Ürün veya koleksiyon ara"
          />
          <div data-mobile-menu-search-results class="space-y-2"></div>
        </section>

        <section class="space-y-2">
          <a data-mobile-link data-discover-nav href="#/discover" class="block rounded-xl border border-stroke px-3 py-2.5 text-sm text-text-primary">Keşfet</a>
          <button
            type="button"
            data-mobile-accordion-trigger="collections"
            aria-expanded="false"
            aria-controls="mobile-collections-panel"
            class="flex w-full items-center justify-between rounded-xl border border-stroke px-3 py-2.5 text-sm text-text-primary"
          >
            Koleksiyonlar
            ${icon("chevronDown", "h-4 w-4")}
          </button>
          <div id="mobile-collections-panel" data-mobile-accordion-panel="collections" class="hidden space-y-2 pl-1">
            ${models
              .map(
                (model) => `
              <a data-mobile-link href="#/model/${model.slug}" class="flex min-h-[48px] items-center gap-2 rounded-xl border border-stroke bg-bg-900/80 px-3 py-2.5 text-sm text-text-muted transition hover:border-stroke-soft hover:text-text-primary">
                ${icon("spark", "h-4 w-4")} ${model.name}
              </a>
            `,
              )
              .join("")}
          </div>
          <button
            type="button"
            data-mobile-accordion-trigger="categories"
            aria-expanded="false"
            aria-controls="mobile-categories-panel"
            class="flex w-full items-center justify-between rounded-xl border border-stroke px-3 py-2.5 text-sm text-text-primary"
          >
            Kategoriler
            ${icon("chevronDown", "h-4 w-4")}
          </button>
          <div id="mobile-categories-panel" data-mobile-accordion-panel="categories" data-mobile-drawer-categories class="hidden space-y-2 pl-1">
            ${categories
              .map(
                (category) => `
              <a data-mobile-link href="#/collections?type=${category.slug}" class="flex min-h-[48px] items-center gap-2 rounded-xl border border-stroke bg-bg-900/80 px-3 py-2.5 text-sm text-text-muted transition hover:border-stroke-soft hover:text-text-primary">
                ${icon(category.icon, "h-4 w-4")} ${category.title}
              </a>
            `,
              )
              .join("")}
          </div>
          <a data-mobile-link href="#/discover?tag=new" class="block rounded-xl border border-stroke px-3 py-2.5 text-sm text-text-primary">Yeni</a>
          <a data-mobile-link href="#/discover?tag=bestseller" class="block rounded-xl border border-stroke px-3 py-2.5 text-sm text-text-primary">Çok Satan</a>
        </section>

        <section class="space-y-2">
          <p class="text-xs uppercase tracking-[0.2em] text-text-muted">Hızlı Bağlantılar</p>
          <div class="space-y-2">
            ${quickLinks
              .map(
                (link) => `
              <a data-mobile-link href="${link.href}" class="flex min-h-[48px] items-center gap-2 rounded-xl border border-stroke bg-bg-900/80 px-3 py-2.5 text-sm text-text-muted transition hover:border-stroke-soft hover:text-text-primary">
                ${icon(link.icon, "h-4 w-4")} ${link.label}
              </a>
            `,
              )
              .join("")}
            <a data-mobile-link href="#/discover" class="flex min-h-[48px] items-center gap-2 rounded-xl border border-stroke bg-bg-900/80 px-3 py-2.5 text-sm text-text-muted transition hover:border-stroke-soft hover:text-text-primary">
              ${icon("gift", "h-4 w-4")} Hediye Kartı
            </a>
          </div>
        </section>

        <section class="space-y-2">
          <p class="text-xs uppercase tracking-[0.2em] text-text-muted">Öne Çıkan</p>
          <div class="space-y-2">
            ${featuredProducts
              .map((product) => {
                const imageList = getImageList(product);
                const imageChain = serializeImageChain(imageList);
                const imageOne = getImageSrc(imageList, 0);
                return `
              <a data-mobile-link href="#/product/${product.id}" class="block rounded-xl border border-stroke bg-bg-900/80 p-3 transition hover:border-stroke-soft">
                <div class="flex gap-3">
                  <div class="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-stroke-soft bg-bg-900/70">
                    <img src="${imageOne}" data-image-chain="${imageChain}" alt="${product.name}" class="h-full w-full object-cover" loading="lazy" />
                  </div>
                  <div class="min-w-0">
                    <p class="truncate text-sm font-medium">${product.name}</p>
                    <p class="mt-1 text-sm text-accent-gold">${formatTRY(product.priceTRY)}</p>
                  </div>
                </div>
              </a>
            `;
              })
              .join("")}
          </div>
        </section>
      </div>
    </aside>
  `;

  return { desktopControls, desktopPanels: collectionsPanel + categoriesPanel, mobileMenu };
}

export function mountMegaMenuEvents(navRoot) {
  const hoverDelay = 180;
  const menuKeys = ["collections", "categories"];
  const controllers = Object.fromEntries(
    menuKeys.map((key) => [
      key,
      {
        key,
        trigger: navRoot.querySelector(`[data-menu-trigger="${key}"]`),
        panel: navRoot.querySelector(`[data-menu-panel="${key}"]`),
      },
    ]),
  );

  const mobileButtons = Array.from(navRoot.querySelectorAll("[data-mobile-menu-btn]"));
  const mobileDrawer = navRoot.querySelector("[data-mobile-menu]");
  const mobileBackdrop = navRoot.querySelector("[data-mobile-drawer-backdrop]");
  const mobileDrawerClose = navRoot.querySelector("[data-mobile-drawer-close]");
  const mobileCategoriesLauncher = navRoot.querySelector("[data-open-mobile-categories-drawer]");
  const mobileAccordionTriggers = Array.from(
    navRoot.querySelectorAll("[data-mobile-accordion-trigger]"),
  );

  let openMenu = null;
  let closeTimer = null;
  let mobileOpen = false;
  let lastMobileTrigger = null;

  function isDesktop() {
    return window.innerWidth >= 769;
  }

  function clearCloseTimer() {
    if (!closeTimer) return;
    window.clearTimeout(closeTimer);
    closeTimer = null;
  }

  function setPanelVisible(key, visible) {
    const cfg = controllers[key];
    if (!cfg?.panel || !cfg?.trigger) return;
    cfg.panel.classList.toggle("invisible", !visible);
    cfg.panel.classList.toggle("pointer-events-none", !visible);
    cfg.panel.classList.toggle("opacity-0", !visible);
    cfg.trigger.setAttribute("aria-expanded", visible ? "true" : "false");
  }

  function syncDesktopMenus() {
    menuKeys.forEach((key) => setPanelVisible(key, openMenu === key));
  }

  function closeDesktop() {
    clearCloseTimer();
    openMenu = null;
    syncDesktopMenus();
  }

  function openDesktopMenu(key) {
    if (!isDesktop()) return;
    clearCloseTimer();
    openMenu = key;
    syncDesktopMenus();
  }

  function toggleDesktopMenu(key) {
    if (!isDesktop()) return;
    clearCloseTimer();
    openMenu = openMenu === key ? null : key;
    syncDesktopMenus();
  }

  function scheduleClose() {
    if (!isDesktop()) return;
    clearCloseTimer();
    closeTimer = window.setTimeout(() => {
      openMenu = null;
      syncDesktopMenus();
    }, hoverDelay);
  }

  function setMobileDrawer(visible, triggerButton = null) {
    if (!mobileDrawer || !mobileBackdrop) return;
    if (visible) {
      lastMobileTrigger = triggerButton || document.activeElement;
    }
    mobileOpen = visible;
    mobileDrawer.classList.toggle("-translate-x-full", !visible);
    mobileDrawer.classList.toggle("opacity-0", !visible);
    mobileDrawer.classList.toggle("pointer-events-none", !visible);
    mobileBackdrop.classList.toggle("invisible", !visible);
    mobileBackdrop.classList.toggle("pointer-events-none", !visible);
    mobileBackdrop.classList.toggle("opacity-0", !visible);
    mobileButtons.forEach((button) =>
      button.setAttribute("aria-expanded", visible ? "true" : "false"),
    );
    document.body.style.overflow = visible ? "hidden" : "";
    if (visible) {
      window.setTimeout(() => {
        const focusable = mobileDrawer.querySelector(
          'input:not([disabled]), button:not([disabled]), a[href]',
        );
        focusable?.focus();
      }, 10);
    } else if (lastMobileTrigger?.focus) {
      window.setTimeout(() => lastMobileTrigger.focus(), 0);
    }
  }

  function openMobileDrawer({ focusCategories = false } = {}) {
    setMobileDrawer(true);
    if (!focusCategories) return;
    const categoriesTrigger = navRoot.querySelector(
      '[data-mobile-accordion-trigger="categories"]',
    );
    const categoriesPanel = navRoot.querySelector(
      '[data-mobile-accordion-panel="categories"]',
    );
    if (categoriesTrigger && categoriesPanel) {
      categoriesTrigger.setAttribute("aria-expanded", "true");
      categoriesPanel.classList.remove("hidden");
    }
    const categoriesAnchor = navRoot.querySelector("[data-mobile-drawer-categories]");
    categoriesAnchor?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  menuKeys.forEach((key) => {
    const cfg = controllers[key];
    if (!cfg?.trigger || !cfg?.panel) return;

    cfg.trigger.addEventListener("pointerenter", () => {
      openDesktopMenu(key);
    });

    cfg.trigger.addEventListener("pointerleave", () => {
      scheduleClose();
    });

    cfg.panel.addEventListener("pointerenter", () => {
      clearCloseTimer();
    });

    cfg.panel.addEventListener("pointerleave", () => {
      scheduleClose();
    });

    cfg.trigger.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      toggleDesktopMenu(key);
    });
  });

  mobileButtons.forEach((button) => {
    button.addEventListener("click", () => setMobileDrawer(!mobileOpen, button));
  });

  mobileCategoriesLauncher?.addEventListener("click", (event) => {
    event.preventDefault();
    openMobileDrawer({ focusCategories: true });
  });

  mobileBackdrop?.addEventListener("click", () => setMobileDrawer(false));
  mobileDrawerClose?.addEventListener("click", () => setMobileDrawer(false));

  mobileAccordionTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const key = trigger.dataset.mobileAccordionTrigger;
      const panel = navRoot.querySelector(`[data-mobile-accordion-panel="${key}"]`);
      if (!panel) return;
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
      panel.classList.toggle("hidden", expanded);
    });
  });

  function handlePointerDown(event) {
    const target = event.target;

    if (openMenu) {
      const cfg = controllers[openMenu];
      const insideTrigger = cfg?.trigger?.contains(target);
      const insidePanel = cfg?.panel?.contains(target);
      if (!insideTrigger && !insidePanel) {
        closeDesktop();
      }
    }

    if (mobileOpen && mobileDrawer && mobileBackdrop) {
      const insideDrawer = mobileDrawer.contains(target);
      const clickedBackdrop = mobileBackdrop.contains(target);
      if (!insideDrawer && clickedBackdrop) {
        setMobileDrawer(false);
      }
    }
  }

  function handleEscape(event) {
    if (event.key !== "Escape") return;
    closeDesktop();
    setMobileDrawer(false);
  }

  function handleMobileFocusTrap(event) {
    if (!mobileOpen || !mobileDrawer || event.key !== "Tab") return;
    const focusable = Array.from(
      mobileDrawer.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    }
  }

  function handleNavClick(event) {
    if (event.target.closest("[data-menu-link]") || event.target.closest("[data-mobile-link]")) {
      closeDesktop();
      setMobileDrawer(false);
    }
  }

  function handleHashChange() {
    closeDesktop();
    setMobileDrawer(false);
  }

  function handleViewportChange() {
    if (!isDesktop()) {
      closeDesktop();
      return;
    }
  }

  syncDesktopMenus();

  window.addEventListener("pointerdown", handlePointerDown);
  document.addEventListener("keydown", handleEscape);
  document.addEventListener("keydown", handleMobileFocusTrap);
  navRoot.addEventListener("click", handleNavClick);
  window.addEventListener("hashchange", handleHashChange);
  window.addEventListener("resize", handleViewportChange);
  window.addEventListener("scroll", handleViewportChange, true);

  return () => {
    clearCloseTimer();
    closeDesktop();
    setMobileDrawer(false);
    window.removeEventListener("pointerdown", handlePointerDown);
    document.removeEventListener("keydown", handleEscape);
    document.removeEventListener("keydown", handleMobileFocusTrap);
    navRoot.removeEventListener("click", handleNavClick);
    window.removeEventListener("hashchange", handleHashChange);
    window.removeEventListener("resize", handleViewportChange);
    window.removeEventListener("scroll", handleViewportChange, true);
  };
}
export function stars(rating) {
  const full = Math.round(rating);
  return new Array(5)
    .fill(0)
    .map(
      (_, index) =>
        `<span class="${index < full ? "text-accent-gold" : "text-stroke-soft"}">&#9733;</span>`,
    )
    .join("");
}

export function productCard(product, modelName, options = {}) {
  const badge = badgeFor(product);
  const customImages = Array.isArray(options?.imageList) ? options.imageList : [];
  const imageList = customImages.length ? customImages : getImageList(product);
  const imageChain = serializeImageChain(imageList);
  const imageOne = getImageSrc(imageList, 0);
  const imageCount = imageList.length;
  return `
    <article data-product-card data-product-id="${product.id}" class="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d131b]/92 p-4 shadow-[0_18px_55px_rgba(0,0,0,0.65)] transition duration-200 ease-out hover:-translate-y-0.5 hover:border-[rgba(200,167,90,0.18)] hover:shadow-[0_24px_62px_rgba(0,0,0,0.72)]">
      <div
        data-card-nav="${product.id}"
        role="link"
        tabindex="0"
        aria-label="${product.name} ürün detayına git"
        class="block cursor-pointer space-y-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70"
      >
        <div class="product-image-shell kage-media kage-product-media border border-white/10 bg-[#0a0f15]">
          <img data-image-current data-image-chain="${imageChain}" src="${imageOne}" alt="${product.name}" class="product-image-media kage-img absolute inset-0 transition-[opacity,transform,filter] duration-300 group-hover:scale-[1.03]" loading="lazy" />
          <img data-image-next data-image-chain="${imageChain}" src="${imageOne}" alt="${product.name}" class="product-image-media kage-img absolute inset-0 scale-[1.01] opacity-0 transition-[opacity,transform,filter] duration-[320ms] ease-out" style="display:none;" loading="lazy" />
          <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.32)_65%,rgba(0,0,0,0.5)_100%)]"></div>
          <div class="product-image-noise pointer-events-none absolute inset-0"></div>
          <span class="tech-badge absolute right-3 top-3 rounded-full px-2 py-1 text-[10px] text-text-muted">${badge}</span>
          <span data-image-indicator class="absolute left-3 top-3 rounded-full border border-white/20 bg-black/60 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/72">1/${imageCount}</span>
          <button data-gallery-dir="-1" class="absolute left-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 opacity-0 transition duration-200 hover:border-[#c8a75a] hover:text-[#e2c786] group-hover:opacity-100 focus:opacity-100">${icon("chevronLeft", "h-4 w-4")}</button>
          <button data-gallery-dir="1" class="absolute right-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 opacity-0 transition duration-200 hover:border-[#c8a75a] hover:text-[#e2c786] group-hover:opacity-100 focus:opacity-100">${icon("chevronRight", "h-4 w-4")}</button>
        </div>
        <div class="space-y-2">
          <p class="text-xs uppercase tracking-[0.18em] text-white/60">${modelName}</p>
          <h3 class="font-semibold leading-tight text-white/92">${product.name}</h3>
          <p class="text-lg font-semibold text-accent-gold">${formatTRY(product.priceTRY)}</p>
        </div>
      </div>
      <footer class="mt-3 flex min-h-[48px] items-center justify-between gap-3">
        <div class="text-xs">${stars(product.rating)} <span class="text-white/58">(${product.reviewCount})</span></div>
        <button data-quick-add="${product.id}" class="inline-flex shrink-0 items-center justify-center rounded-lg border border-[#c8a75a]/55 bg-[#b8954c]/12 px-3 py-2 text-xs font-semibold text-[#ecd8a6] transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#b8954c]/24">
          Hızlı Ekle
        </button>
      </footer>
    </article>
  `;
}

export function productCardSkeleton() {
  return `
    <article class="rounded-2xl border border-white/10 bg-[#0d131b]/92 p-4 shadow-[0_18px_55px_rgba(0,0,0,0.65)] animate-pulse">
      <div class="kage-product-media rounded-xl border border-white/10 bg-surface-850"></div>
      <div class="mt-3 space-y-2">
        <div class="h-3 w-24 rounded bg-surface-850"></div>
        <div class="h-4 w-3/4 rounded bg-surface-850"></div>
        <div class="h-5 w-20 rounded bg-surface-850"></div>
      </div>
    </article>
  `;
}

