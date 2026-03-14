import {
  createMegaMenu,
  getNavPillClass,
  icon,
  mountMegaMenuEvents,
  typeLabel,
} from "./components";
import { createModal } from "../utils/modal";
import { formatTRY } from "../utils/money";
import { setupMarquee } from "../utils/dom";

export function createLayout(appRoot, store) {
  const megaMenu = createMegaMenu({
    models: store.models,
    featuredProducts: store.products.slice(0, 2),
  });

  appRoot.innerHTML = `
    <div class="min-h-screen bg-[linear-gradient(180deg,#0d1624_0%,#0b1320_54%,#070d18_100%)] font-body text-text-primary noise-layer">
      <div data-top-marquee style="--marquee-duration: 40s;" class="header-tech top-marquee border-b border-white/10 bg-[#0a1220] text-[10px] uppercase text-[#f1eee7]">
        <div class="top-marquee-inner px-4 sm:px-6 lg:px-8">
          <div data-marquee-track class="marquee-track">
            <div data-marquee-content class="marquee-content">
              <span class="marquee-item">PREMIUM MÜŞTERİLER KARGO ÜCRETİ ÖDEMEZ</span>
              <span class="marquee-item">PREMIUM MÜŞTERİLER HER KONUDA HEMEN DESTEK ALABİLİR</span>
              <span class="marquee-item">SINIRLI ÜRETİM PARÇALAR</span>
              <span class="marquee-item">TÜRKİYE GENELİ HIZLI KARGO</span>
            </div>
            <div data-marquee-content-clone aria-hidden="true" class="marquee-content"></div>
          </div>
        </div>
      </div>
      <header data-header class="layout-bounded header-tech header-shell sticky top-0 z-50 border-b border-white/12 bg-[#0a1220]/95 transition-all duration-220 ease-out">
        <div data-nav-root class="site-container relative z-[60] w-full py-3 transition-all duration-220 ease-out">
          <nav class="space-y-3">
            <div class="mobile-header-row relative grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-2xl bg-surface-900/72 px-4 py-3 shadow-[0_16px_38px_rgba(0,0,0,0.36)]">
              <div class="mobile-header-left flex min-w-0 items-center gap-2">
                <button data-mobile-menu-btn type="button" aria-expanded="false" class="mobile-inline-at-768 hidden h-10 w-10 items-center justify-center rounded-xl border border-stroke bg-bg-900/70 text-text-primary transition hover:border-accent-gold/60" aria-label="Menü">
                  ${icon("menu", "h-4 w-4")}
                </button>
                <div class="hidden min-w-0 items-center gap-2 sm:flex">
                  <span class="inline-flex items-center rounded-full border border-accent-gold/35 bg-accent-gold/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#f0d79f]">Limited Drop</span>
                  <span class="h-px flex-1 bg-gradient-to-r from-accent-gold/35 to-transparent"></span>
                </div>
              </div>
              <div class="brand-shell">
                <span class="brand-line brand-line--left" aria-hidden="true"></span>
                <a href="#/" class="mobile-header-logo brandWrap group items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-950">
                  <div class="brandEyebrow brandMeta text-[10px] sm:text-[11px] lg:text-center">PREMIUM WARRIOR APPAREL</div>
                  <div class="brandTitle text-[1.55rem] sm:text-[1.72rem] lg:text-center">KAGE ATELIER</div>
                  <div class="brandSubtitle brandMeta text-[10px] sm:text-[11px] lg:text-center">EST. 2026 � LIMITED PRODUCTION</div>
                </a>
                <span class="brand-line brand-line--right" aria-hidden="true"></span>
              </div>
              <div class="mobile-header-right flex min-w-0 items-center justify-end gap-2">
                <div class="mobile-at-768 hidden items-center gap-1.5">
                  <button type="button" data-mobile-search-btn class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stroke bg-bg-900/70 text-text-primary transition hover:border-accent-gold/60" aria-label="Ürün ara">
                    ${icon("search", "h-4 w-4")}
                  </button>
                  <a href="#/account?tab=profile" class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stroke bg-bg-900/70 text-text-primary transition hover:border-accent-gold/60" aria-label="Hesabım">
                    ${icon("user", "h-4 w-4")}
                  </a>
                  <a href="#/cart" class="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stroke bg-bg-900/70 text-text-primary transition hover:border-accent-gold/60" aria-label="Sepet">
                    ${icon("cart", "h-4 w-4")}
                    <span data-mobile-cart-badge class="absolute -right-1 -top-1 min-w-[18px] rounded-full border border-accent-gold/55 bg-accent-gold/90 px-1 text-center text-[10px] font-semibold text-black">0</span>
                  </a>
                </div>
                <div class="hidden min-w-0 items-center gap-2 sm:flex">
                  <span class="h-px flex-1 bg-gradient-to-l from-accent-gold/35 to-transparent"></span>
                  <span class="inline-flex items-center rounded-full border border-white/20 bg-bg-900/55 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-white/80">Night Shift</span>
                </div>
              </div>
            </div>

            <div class="desktop-from-769 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 lg:gap-3">
              <div class="hidden min-w-0 lg:block">
                <div class="scrollbar-none flex min-w-0 items-center gap-2 overflow-x-auto rounded-2xl border border-stroke bg-surface-900/78 px-2 py-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.34)]">
                  ${megaMenu.desktopControls}
                </div>
              </div>
              <div class="justify-self-end rounded-2xl border border-stroke bg-surface-900/78 p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.34)]">
                <div class="flex min-w-0 items-center justify-end gap-2 lg:min-w-0">
                  <button data-mobile-menu-btn type="button" aria-expanded="false" class="${getNavPillClass("lg:hidden")}" aria-label="Menu">${icon("menu")}</button>
                  <button type="button" data-search-btn class="${getNavPillClass("min-w-[2.5rem] px-2.5 hover:text-accent-gold hover:ring-1 hover:ring-accent-gold/35 [&>svg]:h-4 [&>svg]:w-4 [&>svg]:transition [&>svg]:duration-200 hover:[&>svg]:-translate-y-px")}" aria-label="Ürün ara">${icon("search", "h-4 w-4")}</button>
                  <div data-account-menu class="relative">
                    <button type="button" data-account-trigger class="${getNavPillClass("group relative min-w-[2.5rem] px-2.5 hover:text-accent-gold hover:ring-1 hover:ring-accent-gold/35 [&>span>svg]:h-4 [&>span>svg]:w-4 [&>span>svg]:transition [&>span>svg]:duration-200 hover:[&>span>svg]:-translate-y-px")}" aria-haspopup="menu" aria-expanded="false" aria-label="Hesabım">
                      <span data-account-icon>${icon("user", "h-4 w-4")}</span>
                      <span data-account-avatar class="hidden h-6 min-w-6 items-center justify-center rounded-full border border-accent-gold/60 bg-accent-gold/15 px-1 text-[11px] font-semibold text-accent-gold"></span>
                    </button>
                    <div data-account-dropdown role="menu" class="invisible pointer-events-none absolute right-0 top-full z-50 mt-2 w-72 translate-y-2 rounded-2xl border border-stroke bg-surface-900/95 p-3 opacity-0 shadow-card backdrop-blur-md transition-all duration-150 ease-out">
                      <div class="rounded-xl border border-stroke bg-bg-900/70 px-3 py-2">
                        <p data-account-name class="text-sm font-semibold">Misafir</p>
                        <p data-account-email class="mt-0.5 truncate text-xs text-text-muted">Giriş yapılmadı</p>
                      </div>
                      <div class="my-2 h-px bg-stroke"></div>
                      <div class="space-y-1">
                        <a href="#/account?auth=login" data-account-guest-link class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-text-muted transition hover:bg-bg-900 hover:text-text-primary">${icon("user", "h-4 w-4")}Giriş Yap</a>
                        <a href="#/account?auth=register" data-account-guest-link class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-text-muted transition hover:bg-bg-900 hover:text-text-primary">${icon("spark", "h-4 w-4")}Kayıt Ol</a>
                        <a href="#/account?tab=orders" data-account-auth-link class="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm text-text-muted transition hover:bg-bg-900 hover:text-text-primary">${icon("truck", "h-4 w-4")}Siparişlerim</a>
                        <a href="#/account?tab=tickets" data-account-auth-link class="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm text-text-muted transition hover:bg-bg-900 hover:text-text-primary">${icon("shield", "h-4 w-4")}Destek Taleplerim</a>
                        <a href="#/account?tab=addresses" data-account-auth-link class="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm text-text-muted transition hover:bg-bg-900 hover:text-text-primary">${icon("tag", "h-4 w-4")}Adreslerim</a>
                        <a href="#/account?tab=profile" data-account-auth-link class="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm text-text-muted transition hover:bg-bg-900 hover:text-text-primary">${icon("user", "h-4 w-4")}Hesap Ayarları</a>
                        <button type="button" data-account-logout class="hidden w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-danger-soft transition hover:bg-danger/10">${icon("close", "h-4 w-4")}Çıkış Yap</button>
                      </div>
                    </div>
                  </div>
                  <a href="#/cart" class="${getNavPillClass("relative min-w-[2.5rem] px-2.5 hover:text-accent-gold hover:ring-1 hover:ring-accent-gold/35 [&>svg]:h-4 [&>svg]:w-4 [&>svg]:transition [&>svg]:duration-200 hover:[&>svg]:-translate-y-px")}" aria-label="Sepet">${icon("cart", "h-4 w-4")}
                    <span data-cart-badge class="absolute -right-1 -top-1 min-w-[18px] rounded-full border border-accent-gold/55 bg-accent-gold/90 px-1 text-center text-[10px] font-semibold text-black">0</span>
                  </a>
                </div>
              </div>
            </div>
            <div class="desktop-from-769 flex min-w-0 items-center gap-2 overflow-x-auto scrollbar-none lg:hidden">
              <a data-nav-pill data-nav-key="discover" data-discover-nav href="#/discover" class="${getNavPillClass()}">Keşfet</a>
              <a data-nav-pill data-nav-key="new" href="#/discover?tag=new" class="${getNavPillClass()}">Yeni</a>
              <a data-nav-pill data-nav-key="bestseller" href="#/discover?tag=bestseller" class="${getNavPillClass()}">Çok Satan</a>
              <button type="button" data-open-mobile-categories-drawer class="${getNavPillClass()}">Filtreler</button>
            </div>
          </nav>
          <div class="hidden lg:block">
            ${megaMenu.desktopPanels}
          </div>
          ${megaMenu.mobileMenu}
        </div>
      </header>
      <div class="layout-bounded header-divider" aria-hidden="true"></div>
      <main id="page-root" class="layout-bounded"></main>
      <footer class="layout-bounded mt-24 border-t border-stroke bg-bg-900/70">
        <div class="desktop-from-769 site-container grid gap-10 py-12 lg:grid-cols-4">
          <div class="space-y-3">
            <p class="text-xs uppercase tracking-[0.25em] text-accent-gold">Kage Atelier</p>
            <p class="text-sm text-text-muted">Disiplin, sadelik ve premium işçilik etrafında tasarlanan modern warrior apparel.</p>
          </div>
          <div class="space-y-2 text-sm">
            <p class="font-semibold">Koleksiyonlar</p>
            <a class="block text-text-muted hover:text-text-primary" href="#/collections?type=tshirt">T-Shirt</a>
            <a class="block text-text-muted hover:text-text-primary" href="#/collections?type=sweatshirt">Sweatshirt</a>
            <a class="block text-text-muted hover:text-text-primary" href="#/collections?type=atlet">Atlet</a>
          </div>
          <div class="space-y-2 text-sm">
            <p class="font-semibold">Destek</p>
            <a class="block text-text-muted transition hover:text-text-primary" href="#/support/faq">Sıkça Sorulan Sorular</a>
            <a class="block text-text-muted transition hover:text-text-primary" href="#/support/shipping-returns">Kargo ve İade</a>
            <a class="block text-text-muted transition hover:text-text-primary" href="#/support/kvkk">KVKK</a>
          </div>
          <div class="space-y-3">
            <p class="font-semibold">Bülten</p>
            <div class="flex gap-2">
              <input class="w-full rounded-xl border border-stroke bg-surface-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" placeholder="E-posta adresiniz" />
              <button class="rounded-xl border border-accent-bronze px-3 py-2 text-sm transition hover:bg-accent-bronze/20">Katıl</button>
            </div>
            <p class="text-xs text-text-muted">Yeni drop ve kampanyaları önce öğrenin.</p>
          </div>
        </div>
        <div class="mobile-block-at-768 hidden site-container space-y-3 py-8">
          <section class="rounded-xl border border-stroke bg-surface-900/70 p-3">
            <p class="text-xs uppercase tracking-[0.2em] text-accent-gold">KAGE ATELIER</p>
            <p class="mt-2 text-sm text-text-muted">Disiplin, sadelik ve premium işçilik etrafında tasarlanan modern warrior apparel.</p>
          </section>
          <section class="rounded-xl border border-stroke bg-surface-900/70">
            <button type="button" data-footer-toggle="collections" aria-expanded="false" class="flex w-full items-center justify-between px-3 py-3 text-sm font-semibold">
              Koleksiyonlar ${icon("chevronDown", "h-4 w-4")}
            </button>
            <div data-footer-panel="collections" class="hidden space-y-2 border-t border-stroke px-3 py-3 text-sm">
              <a class="block text-text-muted hover:text-text-primary" href="#/collections?type=tshirt">T-Shirt</a>
              <a class="block text-text-muted hover:text-text-primary" href="#/collections?type=sweatshirt">Sweatshirt</a>
              <a class="block text-text-muted hover:text-text-primary" href="#/collections?type=atlet">Atlet</a>
            </div>
          </section>
          <section class="rounded-xl border border-stroke bg-surface-900/70">
            <button type="button" data-footer-toggle="support" aria-expanded="false" class="flex w-full items-center justify-between px-3 py-3 text-sm font-semibold">
              Destek ${icon("chevronDown", "h-4 w-4")}
            </button>
            <div data-footer-panel="support" class="hidden space-y-2 border-t border-stroke px-3 py-3 text-sm">
              <a class="block text-text-muted transition hover:text-text-primary" href="#/support/faq">Sıkça Sorulan Sorular</a>
              <a class="block text-text-muted transition hover:text-text-primary" href="#/support/shipping-returns">Kargo ve İade</a>
              <a class="block text-text-muted transition hover:text-text-primary" href="#/support/kvkk">KVKK</a>
            </div>
          </section>
          <section class="rounded-xl border border-stroke bg-surface-900/70 p-3">
            <p class="text-sm font-semibold">Bülten</p>
            <div class="mt-2 space-y-2">
              <input class="w-full rounded-xl border border-stroke bg-surface-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" placeholder="E-posta adresiniz" />
              <button class="w-full rounded-xl border border-accent-bronze px-3 py-2 text-sm transition hover:bg-accent-bronze/20">Katıl</button>
            </div>
          </section>
        </div>
        <div class="border-t border-stroke">
          <div class="site-container py-4 text-center text-xs text-text-muted">(c) ${new Date().getFullYear()} Kage Atelier. T\u00fcm haklari saklidir.</div>
        </div>
      </footer>
      <a data-whatsapp-fab target="_blank" rel="noreferrer" class="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border border-accent-gold/40 bg-surface-850 text-[#7dff84] shadow-glow transition hover:scale-105 hover:shadow-[0_0_0_1px_rgba(77,222,128,0.55),0_14px_34px_rgba(0,0,0,0.45)]" aria-label="WhatsApp destek">
        ${icon("whatsapp", "h-7 w-7")}
      </a>
    </div>
  `;

  const pageRoot = appRoot.querySelector("#page-root");
  const cartBadge = appRoot.querySelector("[data-cart-badge]");
  const mobileCartBadge = appRoot.querySelector("[data-mobile-cart-badge]");
  const searchButton = appRoot.querySelector("[data-search-btn]");
  const mobileSearchButton = appRoot.querySelector("[data-mobile-search-btn]");
  const mobileMenuSearchInput = appRoot.querySelector("[data-mobile-menu-search]");
  const mobileMenuSearchResults = appRoot.querySelector("[data-mobile-menu-search-results]");
  const whatsappFab = appRoot.querySelector("[data-whatsapp-fab]");
  const navRoot = appRoot.querySelector("[data-nav-root]");
  const marqueeElement = appRoot.querySelector("[data-top-marquee]");
  const headerElement = appRoot.querySelector("[data-header]");
  const accountMenu = appRoot.querySelector("[data-account-menu]");
  const accountButton = appRoot.querySelector("[data-account-trigger]");
  const accountDropdown = appRoot.querySelector("[data-account-dropdown]");
  const accountIcon = appRoot.querySelector("[data-account-icon]");
  const accountAvatar = appRoot.querySelector("[data-account-avatar]");
  const accountName = appRoot.querySelector("[data-account-name]");
  const accountEmail = appRoot.querySelector("[data-account-email]");
  const accountLogout = appRoot.querySelector("[data-account-logout]");
  const accountAuthLinks = Array.from(appRoot.querySelectorAll("[data-account-auth-link]"));
  const accountGuestLinks = Array.from(appRoot.querySelectorAll("[data-account-guest-link]"));
  let lastScrollY = 0;

  mountMegaMenuEvents(navRoot);
  setupMarquee(marqueeElement);

  function syncCartBadge() {
    const value = String(store.getCartCount());
    if (cartBadge) cartBadge.textContent = value;
    if (mobileCartBadge) mobileCartBadge.textContent = value;
  }

  function syncNavPills() {
    const hash = window.location.hash.replace(/^#/, "") || "/";
    const [path, queryString = ""] = hash.split("?");
    const query = new URLSearchParams(queryString);
    const tag = query.get("tag");
    const pills = Array.from(appRoot.querySelectorAll("[data-nav-pill]"));
    const activeClass = [
      "border-accent-gold/80",
      "bg-accent-gold/10",
      "text-text-primary",
      "shadow-glow",
      "shadow-[inset_0_0_0_1px_rgba(224,184,79,0.24)]",
    ];
    pills.forEach((pill) => {
      const key = pill.dataset.navKey;
      const active =
        (key === "discover" && path === "/discover" && !tag) ||
        (key === "new" && path === "/discover" && tag === "new") ||
        (key === "bestseller" && path === "/discover" && tag === "bestseller");
      activeClass.forEach((className) => pill.classList.toggle(className, active));
      pill.classList.toggle("is-active-nav", active);
    });
  }

  function syncHeaderScrollState() {
    if (!headerElement || !navRoot) return;
    const currentScrollY = Math.max(0, window.scrollY || 0);
    const compact = currentScrollY > 30;
    headerElement.classList.toggle("is-compact", compact);
    navRoot.classList.toggle("py-3", !compact);
    navRoot.classList.toggle("py-2", compact);

    const scrollingDown = currentScrollY > lastScrollY + 6;
    const scrollingUp = currentScrollY < lastScrollY - 2;

    if (currentScrollY <= 24 || scrollingUp) {
      headerElement.classList.remove("-translate-y-full");
    } else if (scrollingDown) {
      headerElement.classList.add("-translate-y-full");
    }

    lastScrollY = currentScrollY;
  }

  function syncUserBadge() {
    const state = store.getState();
    const user = state.user || {};
    const hasSession = Boolean(state.session?.userId && user?.id);
    if (!accountButton || !accountIcon || !accountAvatar) return;
    accountName.textContent = hasSession ? user.name || "Müşteri" : "Misafir";
    accountEmail.textContent = hasSession ? user.email || "mail girilmedi" : "Giriş yapılmadı";
    accountGuestLinks.forEach((link) => link.classList.toggle("hidden", hasSession));
    accountAuthLinks.forEach((link) => link.classList.toggle("hidden", !hasSession));
    accountAuthLinks.forEach((link) => link.classList.toggle("flex", hasSession));
    accountLogout.classList.toggle("hidden", !hasSession);
    accountLogout.classList.toggle("flex", hasSession);
    if (!hasSession) {
      accountIcon.classList.remove("hidden");
      accountAvatar.classList.add("hidden");
      accountAvatar.classList.remove("inline-flex");
      accountButton.setAttribute("aria-label", "Hesabım");
      return;
    }
    const initials = String(user.name || user.email || "M")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((chunk) => chunk[0]?.toUpperCase() || "")
      .join("") || "M";
    accountAvatar.textContent = initials;
    accountIcon.classList.add("hidden");
    accountAvatar.classList.remove("hidden");
    accountAvatar.classList.add("inline-flex");
    accountButton.setAttribute("aria-label", `${user.name || "Müşteri"} hesabım`);
  }

  let accountOpen = false;
  let accountCloseTimer = null;

  function setAccountOpen(visible) {
    accountOpen = visible;
    if (!accountDropdown || !accountButton) return;
    accountDropdown.classList.toggle("invisible", !visible);
    accountDropdown.classList.toggle("pointer-events-none", !visible);
    accountDropdown.classList.toggle("opacity-0", !visible);
    accountDropdown.classList.toggle("translate-y-2", !visible);
    accountButton.setAttribute("aria-expanded", visible ? "true" : "false");
  }

  function clearAccountCloseTimer() {
    if (!accountCloseTimer) return;
    window.clearTimeout(accountCloseTimer);
    accountCloseTimer = null;
  }

  function scheduleAccountClose() {
    clearAccountCloseTimer();
    accountCloseTimer = window.setTimeout(() => setAccountOpen(false), 160);
  }

  function setWhatsappLink() {
    const { whatsappNumber, whatsappMessage } = store.getState().config;
    const encoded = encodeURIComponent(whatsappMessage);
    whatsappFab.href = `https://wa.me/${whatsappNumber}?text=${encoded}`;
  }

  function openSearch() {
    const body = `
      <label class="block space-y-2">
        <span class="text-sm text-text-muted">\u00dcr\u00fcn adi, model veya tip ara</span>
        <input data-search-input type="text" class="w-full rounded-xl border border-stroke bg-bg-900 px-4 py-3 outline-none focus:border-accent-gold" placeholder="örn: Cin Modeli sweatshirt" />
      </label>
      <div data-search-results class="mt-4 max-h-[360px] space-y-2 overflow-auto pr-1"></div>
    `;

    const modal = createModal({ title: "H\u0131zl\u0131 Arama", body });
    const input = modal.element.querySelector("[data-search-input]");
    const resultsWrap = modal.element.querySelector("[data-search-results]");

    function renderSearchResults(term) {
      const matches = store.searchProducts(term).slice(0, 8);
      if (!term.trim()) {
        resultsWrap.innerHTML = '<p class="text-sm text-text-muted">Arama yapmak için bir kelime yazın.</p>';
        return;
      }
      if (!matches.length) {
        resultsWrap.innerHTML = '<p class="text-sm text-text-muted">Sonuç bulunamad\u0131.</p>';
        return;
      }
      resultsWrap.innerHTML = matches
        .map((product) => {
          const model = store.getModelBySlug(product.modelSlug);
          return `
            <a href="#/product/${product.id}" class="flex items-center justify-between rounded-xl border border-stroke bg-bg-900 px-3 py-3 transition hover:border-accent-bronze">
              <div>
                <p class="font-medium">${product.name}</p>
                <p class="text-xs uppercase tracking-[0.16em] text-text-muted">${model?.name || ""} - ${typeLabel(product.type)}</p>
              </div>
              <p class="text-sm text-accent-gold">${formatTRY(product.priceTRY)}</p>
            </a>
          `;
        })
        .join("");
    }

    input.addEventListener("input", (event) => renderSearchResults(event.target.value));
    resultsWrap.addEventListener("click", (event) => {
      if (event.target.closest("a")) modal.close();
    });
    renderSearchResults("");
    input.focus();
  }

  function renderMobileMenuSearch(term) {
    if (!mobileMenuSearchResults) return;
    const q = String(term || "").trim();
    if (!q) {
      mobileMenuSearchResults.innerHTML = "";
      return;
    }
    const items = store.searchProducts(q).slice(0, 5);
    if (!items.length) {
      mobileMenuSearchResults.innerHTML =
        '<p class="px-1 py-1 text-xs text-text-muted">Sonuç bulunamadı.</p>';
      return;
    }
    mobileMenuSearchResults.innerHTML = items
      .map(
        (item) => `
      <a data-mobile-link href="#/product/${item.id}" class="flex items-center justify-between rounded-xl border border-stroke bg-bg-900/80 px-3 py-2 text-sm text-text-muted transition hover:border-stroke-soft hover:text-text-primary">
        <span class="truncate">${item.name}</span>
        <span class="ml-3 shrink-0 text-xs text-accent-gold">${formatTRY(item.priceTRY)}</span>
      </a>
    `,
      )
      .join("");
  }

  navRoot.addEventListener("click", (event) => {
    const discoverLink = event.target.closest('[data-nav-key="discover"]');
    if (!discoverLink) return;
    if (window.location.hash === "#/discover") {
      event.preventDefault();
      window.dispatchEvent(new CustomEvent("discover:append"));
    }
  });

  accountButton?.addEventListener("click", (event) => {
    event.preventDefault();
    if (window.innerWidth < 1024) {
      setAccountOpen(!accountOpen);
      return;
    }
    setAccountOpen(true);
  });

  accountMenu?.addEventListener("mouseenter", () => {
    if (window.innerWidth < 1024) return;
    clearAccountCloseTimer();
    setAccountOpen(true);
  });

  accountMenu?.addEventListener("mouseleave", () => {
    if (window.innerWidth < 1024) return;
    scheduleAccountClose();
  });

  accountMenu?.querySelectorAll("[data-account-auth-link], [data-account-guest-link]").forEach((link) => {
    link.addEventListener("click", () => setAccountOpen(false));
  });

  accountLogout?.addEventListener("click", () => {
    const shouldLogout = window.confirm("\u00C7\u0131k\u0131\u015F yapmak istedi\u011Finize emin misiniz?");
    if (!shouldLogout) return;
    store.logoutUser();
    syncUserBadge();
    setAccountOpen(false);
  });

  document.addEventListener("mousedown", (event) => {
    if (!accountMenu || accountMenu.contains(event.target)) return;
    setAccountOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setAccountOpen(false);
  });

  searchButton?.addEventListener("click", openSearch);
  mobileSearchButton?.addEventListener("click", openSearch);
  mobileMenuSearchInput?.addEventListener("input", (event) =>
    renderMobileMenuSearch(event.target.value),
  );

  appRoot.querySelectorAll("[data-footer-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.footerToggle;
      const panel = appRoot.querySelector(`[data-footer-panel="${key}"]`);
      if (!panel) return;
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", expanded ? "false" : "true");
      panel.classList.toggle("hidden", expanded);
    });
  });
  setWhatsappLink();
  syncCartBadge();
  syncUserBadge();
  syncNavPills();
  syncHeaderScrollState();
  window.addEventListener("hashchange", syncNavPills);
  window.addEventListener("scroll", syncHeaderScrollState, { passive: true });

  return {
    setPage(node) {
      pageRoot.innerHTML = "";
      pageRoot.append(node);
      window.scrollTo({ top: 0, behavior: "auto" });
      setAccountOpen(false);
      syncNavPills();
      syncHeaderScrollState();
    },
    syncCartBadge,
    syncUserBadge,
  };
}




