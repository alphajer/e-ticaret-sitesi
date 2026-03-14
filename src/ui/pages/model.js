import { mountProductCardInteractions, productCard, typeLabel } from "../components";
import {
  getCollectionCover,
  getCollectionGallery,
  serializeImageChain,
} from "../../utils/images";

const types = ["tshirt", "sweatshirt", "atlet", "bere", "sapka", "aksesuar"];

const moodCards = [
  { title: "Midnight Discipline", caption: "Keskin katman, sade form, net karakter." },
  { title: "Urban Ritual", caption: "Şehir ritmine uygun premium warrior estetik." },
];

function storyCopy(model) {
  return [
    `${model.name}, net siluetler ve yüksek dokusal kontrast üzerine kurulu bir koleksiyon dili taşır. Her parça günlük kullanımda güçlü bir duruş ve sade bir karakter sunmak için tasarlandı.`,
    "Koyu zemin, kontrollü vurgu tonları ve detaylardaki hassasiyet bu koleksiyonun imzasıdır. Formu destekleyen materyal seçimi ile performans ve stil aynı çizgide buluşur.",
    "Üretim yaklaşımında dikiş bütünlüğü, kalıp dengesi ve uzun süreli kullanım konforu birlikte ele alınır. Bu kurgu, ürünlerin yalnızca ilk giyimde değil zaman içinde de premium hissini korumasını sağlar.",
    "Bu koleksiyonun hedefi dikkat çekmek değil, karakter koymaktır. Sessiz ama güçlü bir tavırla kombinlerin merkezinde yer alır.",
  ];
}

export function renderModelPage({ params, query, store }) {
  const model = store.getModelBySlug(params.slug);
  const section = document.createElement("section");

  if (!model) {
    section.innerHTML =
      '<div class="site-container py-20 text-center"><p class="text-text-muted">Koleksiyon bulunamadı.</p></div>';
    return section;
  }

  const coverImage = getCollectionCover(model.slug);
  const galleryImages = getCollectionGallery(model.slug, 3);
  const collectionImageChain = serializeImageChain(
    galleryImages.length ? galleryImages : [coverImage],
  );

  const queryType = String(query?.type || "").toLowerCase();
  let activeType = types.includes(queryType) ? queryType : "all";
  const collectionProducts = store.products.filter((product) => product.modelSlug === model.slug);

  function filteredProducts() {
    return collectionProducts
      .filter((product) => activeType === "all" || product.type === activeType);
  }

  const spotlight = [...collectionProducts]
    .sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount)
    .slice(0, 3);

  section.innerHTML = `
    <div class="space-y-14 pb-16">
      <section class="relative min-h-[70vh] overflow-hidden border-b border-stroke">
        <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_16%_20%,rgba(201,159,89,0.2),transparent_36%),radial-gradient(circle_at_80%_10%,rgba(128,58,63,0.22),transparent_34%)]"></div>
        <div class="site-container relative z-10 grid min-h-[70vh] items-center gap-10 py-12 lg:grid-cols-[1.05fr_1fr]">
          <div class="space-y-6">
            <p class="text-xs uppercase tracking-[0.18em] text-accent-gold">${model.badges.join(" · ")}</p>
            <h1 class="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">${model.name}</h1>
            <p class="max-w-xl text-base leading-7 text-text-muted sm:text-lg">${model.tagline}</p>
            <p class="max-w-xl text-sm leading-7 text-text-muted">${model.heroText}</p>
            <a data-scroll-products href="#products" class="inline-flex min-h-[44px] items-center rounded-xl border border-accent-bronze bg-accent-bronze/15 px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-glow">Koleksiyonu Keşfet</a>
          </div>
          <div class="relative h-[46vh] min-h-[360px] overflow-hidden rounded-3xl border border-stroke bg-bg-900/70 shadow-card">
            ${
              coverImage
                ? `<img src="${coverImage}" data-image-chain="${collectionImageChain}" alt="${model.name}" class="absolute inset-0 kage-img" loading="lazy" />`
                : `<div class="absolute inset-0 ${model.coverGradientPreset}"></div>`
            }
            <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,11,0.2),rgba(5,7,11,0.74))]"></div>
            <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(255,255,255,0.15),transparent_42%)]"></div>
            <div class="pointer-events-none absolute inset-0 opacity-25 mix-blend-soft-light [background-image:radial-gradient(rgba(255,255,255,0.16)_0.7px,transparent_0.7px)] [background-size:3px_3px]"></div>
          </div>
        </div>
      </section>

      <section class="site-container grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <article class="rounded-2xl border border-stroke bg-surface-900/85 p-6 shadow-card">
          <p class="text-xs uppercase tracking-[0.18em] text-accent-gold">Hikaye</p>
          <h2 class="mt-3 text-2xl font-bold">Editoryal Not</h2>
          <div class="mt-5 space-y-5 text-[15px] leading-8 text-text-muted">
            <p>${storyCopy(model)[0]}</p>
            <p>${storyCopy(model)[1]}</p>
            <p class="border-l-2 border-accent-gold/45 pl-4 text-white/85">${storyCopy(model)[2]}</p>
            <p>${storyCopy(model)[3]}</p>
          </div>
        </article>
        <div class="space-y-4">
          ${moodCards
            .map(
              (card, index) => `
                <article class="overflow-hidden rounded-2xl border border-stroke bg-surface-900/85 shadow-card">
                  <div class="kage-media kage-collection-media border-b border-white/10">
                    ${
                      galleryImages[index + 1]
                        ? `<img src="${galleryImages[index + 1]}" data-image-chain="${collectionImageChain}" alt="${card.title}" class="kage-img" loading="lazy" />`
                        : `<div class="h-full w-full ${index % 2 ? "bg-tile-three" : "bg-tile-four"}"></div>`
                    }
                    <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,10,15,0.02)_0%,rgba(7,10,15,0.34)_100%)]"></div>
                  </div>
                  <div class="space-y-2 p-4">
                    <p class="text-sm font-semibold">${card.title}</p>
                    <p class="text-xs text-text-muted">${card.caption}</p>
                  </div>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>

      <section class="site-container space-y-5">
        <div class="flex items-end justify-between">
          <div>
            <p class="text-xs uppercase tracking-[0.18em] text-accent-gold">Spotlight</p>
            <h2 class="text-2xl font-bold sm:text-3xl">Öne Çıkan Parçalar</h2>
          </div>
        </div>
        <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          ${spotlight.map((item) => productCard(item, model.name)).join("")}
        </div>
      </section>

      <section class="site-container overflow-hidden rounded-3xl border border-stroke px-6 py-16 shadow-card sm:px-10">
        <div class="relative">
          <div class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_16%_20%,rgba(214,166,95,0.2),transparent_36%),radial-gradient(circle_at_90%_80%,rgba(140,54,59,0.22),transparent_34%),linear-gradient(135deg,#1a1f2b,#252f3d_45%,#1a171f)]"></div>
          <div class="pointer-events-none absolute inset-0 -z-10 opacity-25 bg-[radial-gradient(rgba(255,255,255,0.12)_0.6px,transparent_0.6px)] [background-size:4px_4px]"></div>
          <p class="max-w-3xl text-2xl font-semibold leading-relaxed sm:text-3xl">
            "${model.name} koleksiyonu, gece estetiğini işlevsel formla birleştirerek modern warrior tavrını yeniden tanımlar."
          </p>
        </div>
      </section>

      <section id="products" class="site-container space-y-6">
        <div class="space-y-3">
          <p class="text-xs uppercase tracking-[0.18em] text-accent-gold">Catalog</p>
          <h2 class="text-2xl font-bold sm:text-3xl">Koleksiyondaki Ürünler</h2>
          ${
            activeType !== "all"
              ? `<div class="flex flex-wrap items-center gap-2">
                  <span class="inline-flex items-center rounded-full border border-accent-gold/55 bg-accent-gold/10 px-3 py-1.5 text-xs uppercase tracking-[0.12em] text-[#ecd8a6]">
                    Seçili filtre: ${typeLabel(activeType)}
                  </span>
                  <a href="#/model/${model.slug}" class="inline-flex items-center rounded-lg border border-accent-gold/50 px-3 py-1.5 text-xs font-semibold text-[#ecd8a6] transition hover:bg-[#b8954c]/18">
                    Tümünü Göster
                  </a>
                </div>`
              : ""
          }
          <div data-type-filter class="flex flex-wrap gap-2"></div>
        </div>
        <div data-grid class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"></div>
      </section>
    </div>
  `;

  const typeFilter = section.querySelector("[data-type-filter]");
  const grid = section.querySelector("[data-grid]");
  const productsAnchor = section.querySelector("#products");
  const discoverCta = section.querySelector("[data-scroll-products]");

  function drawTypeChips() {
    const all = [{ key: "all", label: "Tümü" }].concat(
      types.map((type) => ({ key: type, label: typeLabel(type) })),
    );
    typeFilter.innerHTML = all
      .map(
        (item) => `
          <button data-type="${item.key}" class="min-h-[44px] rounded-xl border px-3 py-2 text-sm transition ${
            activeType === item.key
              ? "border-accent-gold bg-accent-bronze/15 text-text-primary"
              : "border-stroke text-text-muted hover:border-stroke-soft"
          }">
            ${item.label}
          </button>
        `,
      )
      .join("");
  }

  function renderGrid() {
    const items = filteredProducts();
    if (!items.length) {
      grid.innerHTML =
        '<p class="col-span-full rounded-2xl border border-dashed border-stroke p-8 text-center text-text-muted">Bu filtrede ürün bulunamadı.</p>';
      return;
    }
    grid.innerHTML = items.map((item) => productCard(item, model.name)).join("");
    mountProductCardInteractions(section, { store });
  }

  typeFilter.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-type]");
    if (!button) return;
    activeType = button.dataset.type;
    drawTypeChips();
    renderGrid();
  });

  discoverCta?.addEventListener("click", (event) => {
    event.preventDefault();
    productsAnchor?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  drawTypeChips();
  renderGrid();
  mountProductCardInteractions(section, { store });
  return section;
}
