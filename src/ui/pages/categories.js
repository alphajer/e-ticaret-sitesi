import { icon, typeLabel } from "../components";

const iconMap = {
  tshirt: "shirt",
  sweatshirt: "layers",
  atlet: "bolt",
  sapka: "cap",
  bere: "beanie",
  aksesuar: "spark",
};

function resolveType(query = {}) {
  const raw = String(query.type || query.highlight || query.category || "").trim().toLowerCase();
  if (!raw) return "";
  return iconMap[raw] ? raw : "";
}

export function renderCategoriesPage({ query = {}, store } = {}) {
  const section = document.createElement("section");
  const activeType = resolveType(query);

  const modelCards = store.models
    .map((model) => {
      const products = store.products.filter((product) => product.modelSlug === model.slug);
      const filteredCount = activeType
        ? products.filter((product) => product.type === activeType).length
        : products.length;
      return { model, filteredCount };
    })
    .filter((item) => item.filteredCount > 0);

  section.innerHTML = `
    <div class="site-container space-y-8 py-10">
      <header class="space-y-3">
        <p class="text-xs uppercase tracking-[0.2em] text-accent-gold">Koleksiyon Merkezi</p>
        <h1 class="text-3xl font-bold sm:text-4xl">Koleksiyonlar</h1>
        <p class="max-w-2xl text-sm text-text-muted sm:text-base">
          Koleksiyonları tek ekranda keşfet, istersen ürün tipine göre filtreleyip ilgili koleksiyona geç.
        </p>
      </header>

      <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
        ${
          activeType
            ? `<p class="inline-flex items-center gap-2 rounded-full border border-accent-gold/55 bg-accent-gold/10 px-3 py-1.5 text-xs uppercase tracking-[0.12em] text-[#ecd8a6]">
                ${icon(iconMap[activeType], "h-3.5 w-3.5")} Seçili filtre: ${typeLabel(activeType)}
              </p>`
            : `<p class="text-xs text-text-muted sm:text-sm">Tüm koleksiyonlar listeleniyor.</p>`
        }
        ${
          activeType
            ? `<a href="#/collections" class="inline-flex items-center gap-1.5 rounded-lg border border-accent-gold/50 px-3 py-1.5 text-xs font-semibold text-[#ecd8a6] transition hover:bg-[#b8954c]/18">
                Tümünü Göster ${icon("arrowRight", "h-3.5 w-3.5")}
              </a>`
            : `<a href="#/discover" class="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-accent-gold underline decoration-accent-gold/70 underline-offset-4 transition hover:text-[#ead2a3]">
                Tüm ürünleri gör ${icon("arrowRight", "h-3.5 w-3.5")}
              </a>`
        }
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        ${
          modelCards.length
            ? modelCards
                .map(
                  ({ model, filteredCount }) => `
                    <article class="rounded-2xl border border-stroke bg-surface-900/85 p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-accent-bronze hover:shadow-glow">
                      <div class="space-y-2">
                        <p class="text-[11px] uppercase tracking-[0.14em] text-white/72">${model.badges.join(" · ")}</p>
                        <h2 class="line-clamp-2 text-2xl font-bold leading-tight text-white/92">${model.name}</h2>
                        <p class="line-clamp-2 text-sm leading-6 text-text-muted">${model.tagline}</p>
                      </div>
                      <div class="mt-5 flex items-center justify-between gap-3">
                        <span class="text-xs text-text-muted">${filteredCount} ürün</span>
                        <a href="#/model/${model.slug}${activeType ? `?type=${activeType}` : ""}" class="inline-flex items-center gap-1.5 rounded-lg border border-accent-gold/50 px-3 py-1.5 text-xs font-semibold text-[#ecd8a6] transition hover:bg-[#b8954c]/18">
                          Koleksiyonu Aç ${icon("arrowRight", "h-3.5 w-3.5")}
                        </a>
                      </div>
                    </article>
                  `,
                )
                .join("")
            : '<p class="col-span-full rounded-2xl border border-dashed border-stroke p-8 text-center text-text-muted">Bu filtre için koleksiyon bulunamadı.</p>'
        }
      </div>
    </div>
  `;

  return section;
}
