import { initCarousel } from "../../utils/carousel";
import { icon, mountProductCardInteractions, productCard } from "../components";
import { mountReviewsSection, renderReviewsSection } from "../components/reviews/ReviewsSection";
import { reviews } from "../../data/reviews";
import {
  getCollectionCover,
  getCollectionGallery,
  getHeroImages,
  getMainMenuPhotoPair,
  serializeImageChain,
} from "../../utils/images";

const heroSlides = [
  {
    eyebrow: "Premium Warrior / Limited Drop",
    title: "Gölge'de Şekillenen Premium Form",
    text: "Katmanlı dokular, bronz vurgular ve keskin siluetlerle gece stilini güçlendir.",
    cta: "#/model/cin-modeli",
    chip: "Limited Drop-09",
    leftTag: "Limited Drop",
    rightTag: "Online'a Özel Drop",
  },
  {
    eyebrow: "Premium Warrior / New Season",
    title: "Gecenin Çizgisinde Net Siluet",
    text: "Sınırlı üretim parçalarla koleksiyonunu güçlendir ve giyimde ritmini tek hamlede kur.",
    cta: "#/model/ronin-koleksiyonu",
    chip: "Drop Sequence-11",
    leftTag: "Yeni Sezon",
    rightTag: "Online'a Özel Drop",
  },
  {
    eyebrow: "Premium Warrior / Curated",
    title: "Sınırlı Formlar, Keskin Duruş",
    text: "Sezonun öne çıkan seçkilerini tek akışta keşfet ve kombinini minimal detaylarla tamamla.",
    cta: "#/model/kage-formu",
    chip: "Curated Capsule",
    leftTag: "Limited Drop",
    rightTag: "Night Shift Edit",
  },
];

const heroQuickNav = [
  { label: "T-Shirt", category: "tshirt" },
  { label: "Sweatshirt", category: "sweatshirt" },
  { label: "Atlet", category: "atlet" },
  { label: "Şapka", category: "sapka" },
  { label: "Bere", category: "bere" },
  { label: "Aksesuar", category: "aksesuar" },
];

export function renderHomePage({ store }) {
  const section = document.createElement("section");
  const featured = store.products.slice(0, 10);
  const heroImages = getHeroImages(heroSlides.length * 2 + 2);
  const featuredTemplateImages = getMainMenuPhotoPair();

  function pickChain(list, startIndex, count = 2) {
    const source = Array.isArray(list) ? list : [];
    if (!source.length) return [];
    return Array.from({ length: count }, (_, offset) => source[(startIndex + offset) % source.length]);
  }

  section.innerHTML = `
    <div class="space-y-14 pb-16">
      <section data-carousel-root class="kage-hero relative overflow-hidden border-y border-white/10 bg-[#070a0f]">
        ${heroSlides
          .map((slide, slideIndex) => {
            const imageChain = pickChain(heroImages, slideIndex * 2, 2);
            const leftImage = imageChain[0] || "";
            const rightImage = imageChain[1] || leftImage;
            const leftChain = serializeImageChain([leftImage, rightImage].filter(Boolean));
            const rightChain = serializeImageChain([rightImage, leftImage].filter(Boolean));
            return `
              <article data-slide class="opacity-0 translate-y-1">
                <div class="kage-hero-vignette absolute inset-0"></div>
                <div class="site-container relative z-10 flex min-h-[480px] items-center py-8 md:min-h-[520px] lg:min-h-[620px]">
                  <div class="grid w-full gap-4 lg:grid-cols-3">
                    <article class="kage-hero-panel kage-hero-panel-side rounded-2xl border border-white/10 bg-[#0a0f15]/86">
                      <img src="${leftImage}" data-image-chain="${leftChain}" alt="KAGE ATELIER limited drop panel" class="kage-img absolute inset-0" loading="lazy" />
                      <div class="kage-hero-panel-overlay absolute inset-0"></div>
                      <div class="relative z-10 p-4">
                        <span class="kage-hero-chip">${slide.leftTag}</span>
                      </div>
                    </article>

                    <article class="order-first mx-auto h-[60vh] min-h-[420px] max-h-[620px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f15]/95 text-center shadow-[0_18px_44px_rgba(0,0,0,0.5)] sm:px-8 lg:order-none lg:h-auto lg:max-h-none lg:px-9">
                      <div class="relative h-full w-full md:hidden">
                        <img src="${leftImage}" data-image-chain="${leftChain}" alt="KAGE ATELIER hero görseli" class="absolute inset-0 h-full w-full object-cover object-[50%_30%] md:hidden" loading="lazy" />
                        <div class="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,10,15,0.3)_0%,rgba(7,10,15,0.58)_45%,rgba(7,10,15,0.88)_100%)] md:hidden"></div>
                      </div>
                      <div class="relative z-10 mx-auto flex h-full max-w-lg flex-col items-center justify-center gap-4 px-6 py-8 md:px-0 md:py-0">
                        <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-white/82 sm:text-[11px]">${slide.eyebrow}</p>
                        <div class="hero-banner-title-wrap">
                          <h1 class="hero-banner-title font-head text-[1.95rem] leading-[1.04] tracking-[0.06em] text-white/92 sm:text-[2.35rem] lg:text-[2.85rem]">
                            ${slide.title}
                          </h1>
                        </div>
                        <p class="hero-banner-copy max-w-md text-sm leading-[1.7] text-white/72 sm:text-[15px]">
                          ${slide.text}
                        </p>
                        <div class="pt-1">
                          <a href="${slide.cta}" class="inline-flex items-center justify-center rounded-xl border border-[#c8a75a] px-7 py-3 text-sm font-semibold text-[#efe1bc] transition duration-200 hover:bg-[#b8954c] hover:text-[#0a0f13] hover:shadow-[0_12px_26px_rgba(0,0,0,0.36)]">
                            Koleksiyona Git
                          </a>
                        </div>
                        <span class="kage-hero-chip">${slide.chip}</span>
                      </div>
                    </article>

                    <article class="kage-hero-panel kage-hero-panel-side rounded-2xl border border-white/10 bg-[#0a0f15]/86">
                      <img src="${rightImage}" data-image-chain="${rightChain}" alt="KAGE ATELIER online drop panel" class="kage-img absolute inset-0" loading="lazy" />
                      <div class="kage-hero-panel-overlay absolute inset-0"></div>
                      <div class="relative z-10 p-4 text-right">
                        <span class="kage-hero-chip">${slide.rightTag}</span>
                      </div>
                    </article>
                  </div>
                </div>
              </article>
            `;
          })
          .join("")}

        <button data-prev class="absolute left-3 top-1/2 z-20 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white/85 transition duration-200 hover:border-[#c8a75a] hover:text-[#e6ce98] sm:h-10 sm:w-10">${icon("chevronLeft", "h-4 w-4")}</button>
        <button data-next class="absolute right-3 top-1/2 z-20 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white/85 transition duration-200 hover:border-[#c8a75a] hover:text-[#e6ce98] sm:h-10 sm:w-10">${icon("chevronRight", "h-4 w-4")}</button>

        <div class="absolute inset-x-0 bottom-4 z-20 flex justify-center px-4 sm:bottom-6">
          <div data-dots class="kage-hero-dots flex items-center gap-2"></div>
        </div>
      </section>

      <section class="site-container -mt-2 w-full">
        <div class="kage-tabs">
          <div class="overflow-x-auto scrollbar-none">
            <nav aria-label="Koleksiyon filtreleri" class="quick-tabs-track mx-auto flex w-max min-w-full items-center justify-start gap-2 px-2 py-1.5 sm:justify-center">
              ${heroQuickNav
                .map(
                  (item) => `<a data-hero-category="${item.category}" href="#/collections?type=${item.category}" class="quick-tabs-pill kage-tab shrink-0 px-3 py-2 text-xs font-mono uppercase tracking-[0.15em] transition duration-200">${item.label}</a>`,
                )
                .join("")}
              <a href="#/collections" class="quick-tabs-pill shrink-0 rounded-full border border-accent-gold/40 bg-accent-gold/10 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-gold transition hover:border-accent-gold/70">Tümünü Göster</a>
            </nav>
          </div>
        </div>
      </section>

      <div class="site-container space-y-16 pt-2">
        <section class="space-y-8">
          <div class="flex items-end justify-between">
            <div>
              <p class="text-xs uppercase tracking-[0.24em] text-accent-gold">Modeller</p>
              <h2 class="text-2xl leading-none sm:text-3xl">Koleksiyonlar</h2>
            </div>
            <a href="#/collections" class="text-sm text-text-muted transition hover:text-accent-gold">Tüm koleksiyonlar -&gt;</a>
          </div>
          <div class="home-collections-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            ${store.models
              .map((model) => {
                const coverGallery = getCollectionGallery(model.slug, 3);
                const coverImage = coverGallery[0] || getCollectionCover(model.slug);
                const coverImageChain = serializeImageChain(
                  coverGallery.length ? coverGallery : [coverImage],
                );
                return `
                  <a href="#/model/${model.slug}" class="group rounded-2xl border border-white/10 bg-[#0d131b]/92 p-3 shadow-[0_16px_40px_rgba(0,0,0,0.55)] transition duration-200 ease-out hover:-translate-y-0.5 hover:border-[rgba(200,167,90,0.2)] hover:shadow-[0_20px_48px_rgba(0,0,0,0.62)]">
                    <div class="kage-media kage-collection-media border border-white/10 bg-[#0a0f15]">
                      ${
                        coverImage
                          ? `<img src="${coverImage}" data-image-chain="${coverImageChain}" alt="${model.name}" class="kage-img kage-collection-image transition duration-500 group-hover:scale-[1.04]" loading="lazy" />`
                          : `<div class="absolute inset-0 ${model.coverGradientPreset}"></div>`
                      }
                      <div class="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,18,0.08)_0%,rgba(8,12,18,0.36)_58%,rgba(8,12,18,0.7)_100%)]"></div>
                      <div class="absolute inset-0 opacity-[0.08] mix-blend-soft-light [background-image:radial-gradient(rgba(255,255,255,0.15)_0.7px,transparent_0.7px)] [background-size:3px_3px]"></div>
                    </div>
                    <div class="space-y-2 px-1 pb-1 pt-4">
                      <p class="text-[11px] uppercase tracking-[0.15em] text-white/72">${model.badges.join(" · ")}</p>
                      <h3 class="line-clamp-2 text-2xl font-bold leading-tight text-white/92">${model.name}</h3>
                      <p class="line-clamp-2 text-sm leading-6 text-white/74">${model.tagline}</p>
                      <p class="pt-2 text-xs uppercase tracking-[0.14em] text-[#c8a75a]">Koleksiyonu Aç</p>
                    </div>
                  </a>
                `;
              })
              .join("")}
          </div>
        </section>

        <section class="space-y-8">
          <div>
            <p class="text-xs uppercase tracking-[0.24em] text-accent-gold">Editör Seçimi</p>
            <h2 class="text-2xl leading-none sm:text-3xl">Öne Çıkan Ürünler</h2>
          </div>
          <div data-carousel-products class="space-y-4">
            <div class="overflow-hidden">
              <div data-carousel-track>
                ${featured
                  .map((product) => {
                    const model = store.getModelBySlug(product.modelSlug);
                    return `<div data-slide>${productCard(product, model?.name || "", { imageList: featuredTemplateImages })}</div>`;
                  })
                  .join("")}
              </div>
            </div>
            <div class="flex items-center justify-between">
              <div class="hidden gap-2 md:flex">
                <button data-prev class="rounded-xl border border-white/10 px-4 py-2 text-sm transition hover:border-[rgba(200,167,90,0.2)]">Önceki</button>
                <button data-next class="rounded-xl border border-white/10 px-4 py-2 text-sm transition hover:border-[rgba(200,167,90,0.2)]">Sonraki</button>
              </div>
              <div data-dots class="flex gap-2"></div>
            </div>
          </div>
        </section>

        <section class="space-y-8">
          ${renderReviewsSection({ reviews, store })}
        </section>
      </div>
    </div>
  `;

  initCarousel(section.querySelector("[data-carousel-root]"), {
    mode: "fade",
    autoplayMs: 6000,
  });
  initCarousel(section.querySelector("[data-carousel-products]"), {
    breakpoints: { 0: 1.15, 768: 2, 1200: 4 },
    gap: 18,
  });
  mountReviewsSection(section, { reviews, store });
  mountProductCardInteractions(section, { store });

  const heroCategoryTabs = Array.from(section.querySelectorAll("[data-hero-category]"));
  function syncHeroCategoryTabs() {
    const normalized = String(window.location.hash || "#/").replace(/^#/, "");
    const [pathOnly, queryString = ""] = normalized.split("?");
    if (pathOnly !== "/collections" && pathOnly !== "/categories" && pathOnly !== "/discover") {
      heroCategoryTabs.forEach((tab) => tab.classList.remove("is-active"));
      return;
    }
    const query = new URLSearchParams(queryString);
    const activeCategory = query.get("type") || query.get("highlight") || query.get("category") || "";
    heroCategoryTabs.forEach((tab) => {
      tab.classList.toggle("is-active", tab.dataset.heroCategory === activeCategory);
    });
  }
  syncHeroCategoryTabs();

  return section;
}
