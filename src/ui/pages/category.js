import {
  mountProductCardInteractions,
  productCard,
  typeLabel,
} from "../components";

function resolveCategoryItems(slug, products) {
  if (slug === "new") {
    return products.filter((product) => (product.tags || []).includes("new"));
  }
  if (slug === "bestsellers") {
    return products.filter((product) => (product.tags || []).includes("bestseller"));
  }
  if (slug === "sale") {
    return products.filter((product) => product.priceTRY <= 799);
  }
  if (slug === "aksesuar") {
    return products.filter((product) => ["bere", "sapka"].includes(product.type));
  }
  return products.filter((product) => product.type === slug);
}

export function renderCategoryPage({ params, store }) {
  const category = params.slug;
  const section = document.createElement("section");
  const items = resolveCategoryItems(category, store.products);
  const models = new Map(store.models.map((model) => [model.slug, model.name]));

  section.innerHTML = `
    <div class="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <header class="space-y-3">
        <p class="text-xs uppercase tracking-[0.24em] text-accent-gold">Kategori</p>
        <h1 class="text-3xl font-bold">${typeLabel(category)}</h1>
        <p class="text-text-muted">${items.length} ürün listeleniyor.</p>
      </header>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        ${
          items.length
            ? items.map((item) => productCard(item, models.get(item.modelSlug))).join("")
            : '<p class="col-span-full rounded-2xl border border-stroke p-8 text-center text-text-muted">Bu kategori için ürün bulunamadı.</p>'
        }
      </div>
    </div>
  `;
  mountProductCardInteractions(section, { store });
  return section;
}
