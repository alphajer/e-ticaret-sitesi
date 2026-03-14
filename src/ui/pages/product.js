import { formatTRY } from "../../utils/money";
import { icon, stars, typeLabel } from "../components";
import { createLightboxGallery } from "../../utils/modal";
import { getProductImages as resolveProductImages, serializeImageChain } from "../../utils/images";
import { reviews as baseReviews } from "../../data/reviews";
import { mapReviewsWithDefaults } from "../components/reviews/reviewsMapper";
import { mountReviewCardInteractions, renderReviewCard } from "../components/reviews/ReviewCard";
import { openReviewDetailModal } from "../components/reviews/ReviewDetailModal";
import { openLightboxModal } from "../components/reviews/LightboxModal";

function getImageSrc(product, index) {
  const images = resolveProductImages(product, 3);
  return images[((index % images.length) + images.length) % images.length];
}

export function renderProductPage({ params, store }) {
  const product = store.getProductById(params.id);
  const section = document.createElement("section");

  if (!product) {
    section.innerHTML =
      '<div class="mx-auto max-w-5xl px-4 py-20 text-center text-text-muted">ürün bulunamadı.</div>';
    return section;
  }

  const model = store.getModelBySlug(product.modelSlug);
  const firstAvailable =
    product.defaultSize ||
    product.variants.find((variant) => variant.stock > 0)?.size ||
    "STD";
  const productImages = resolveProductImages(product, 3);
  const imageChain = serializeImageChain(productImages);
  const allReviews = mapReviewsWithDefaults(baseReviews, store);
  const productReviews = allReviews.filter((item) => item.productId === product.id);
  let selectedSize = firstAvailable;
  let activeImageIndex = 0;

  section.innerHTML = `
    <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-2">
        <div class="rounded-3xl border border-stroke p-5 shadow-card">
          <div data-main-image class="group relative h-[480px] overflow-hidden rounded-2xl border border-stroke-soft bg-bg-900">
            <img
              data-main-img-current
              data-image-chain="${imageChain}"
              src="${getImageSrc(product, activeImageIndex)}"
              alt="${product.name}"
              class="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[380ms] ease-out group-hover:scale-110"
            />
            <img
              data-main-img-next
              data-image-chain="${imageChain}"
              src="${getImageSrc(product, activeImageIndex)}"
              alt="${product.name}"
              class="absolute inset-0 h-full w-full object-cover opacity-0 transition-[opacity,transform] duration-[320ms] ease-out"
              style="display:none;"
            />
            <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_14%,rgba(255,255,255,0.18),transparent_42%)]"></div>
          </div>
          <div class="mt-4 grid grid-cols-4 gap-2">
            ${productImages
              .map(
                (image, index) => `
              <button type="button" data-thumb="${index}" class="group relative h-20 overflow-hidden rounded-xl border border-stroke-soft ${index === 0 ? "ring-1 ring-accent-gold" : ""}">
                <img src="${image}" data-image-chain="${imageChain}" alt="${product.name} thumbnail ${index + 1}" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </button>
            `,
              )
              .join("")}
          </div>
        </div>
        <div class="space-y-6">
          <div>
            <p class="font-mono text-xs uppercase tracking-[0.2em] text-text-muted">${model?.name || ""} - ${typeLabel(product.type)}</p>
            <h1 class="font-head mt-2 text-3xl font-bold tracking-[0.08em]">${product.name}</h1>
                        <div class="mt-3 flex items-center gap-2 text-sm">
              <span>${stars(product.rating)}</span>
              <button type="button" data-scroll-reviews class="text-text-muted transition hover:text-accent-gold">
                ${product.rating} (${product.reviewCount} değerlendirme)
              </button>
            </div>
          </div>
          <p class="text-3xl font-semibold text-accent-gold">${formatTRY(product.priceTRY)}</p>
          <p class="text-sm ${product.stock < 8 ? "text-danger-soft" : "text-text-muted"}">Stok: ${product.stock} adet</p>

          <div class="space-y-5 rounded-2xl border border-stroke bg-surface-900 p-5">
            <div data-size-wrap class="space-y-2">
              <p class="text-sm text-text-muted">Beden Seçin</p>
              <div class="flex flex-wrap gap-2">
                ${product.variants
                  .map((variant) => {
                    const disabled = variant.stock <= 0;
                    const active = variant.size === selectedSize;
                    return `
                    <button
                      type="button"
                      data-size="${variant.size}"
                      ${disabled ? "disabled" : ""}
                      class="rounded-lg border px-3 py-1.5 text-sm ${
                        disabled
                          ? "cursor-not-allowed border-stroke text-text-muted/50"
                          : active
                            ? "border-accent-gold bg-accent-bronze/20"
                            : "border-stroke text-text-muted"
                      }"
                    >
                      ${variant.size}${disabled ? " (Tükendi)" : ""}
                    </button>
                  `;
                  })
                  .join("")}
              </div>
            </div>
            <button data-add-cart class="w-full rounded-xl border border-accent-bronze bg-accent-bronze/15 px-4 py-3 font-semibold transition hover:shadow-glow">
              Sepete Ekle
            </button>
            <a target="_blank" rel="noreferrer" href="https://wa.me/${store.getState().config.whatsappNumber}?text=${encodeURIComponent(`Merhaba, ${product.name} ürünü hakkında bilgi almak istiyorum.`)}" class="inline-flex items-center gap-2 text-sm text-text-muted transition hover:text-accent-gold">
              ${icon("whatsapp", "h-4 w-4")} WhatsApp ile sor
            </a>
          </div>

          <div class="space-y-3" data-accordions>
            <article class="rounded-xl border border-stroke">
              <button class="flex w-full items-center justify-between px-4 py-3 text-left font-medium" data-acc-btn>
                Ürün Detayı
                <span class="text-text-muted">${icon("chevronDown", "h-4 w-4")}</span>
              </button>
              <div class="hidden border-t border-stroke px-4 py-3 text-sm text-text-muted" data-acc-panel>
                Yüksek gramaj kumaş, premium dikiş kalitesi ve formunu koruyan kesim.
              </div>
            </article>
            <article class="rounded-xl border border-stroke">
              <button class="flex w-full items-center justify-between px-4 py-3 text-left font-medium" data-acc-btn>
                Kargo ve Teslimat
                <span class="text-text-muted">${icon("chevronDown", "h-4 w-4")}</span>
              </button>
              <div class="hidden border-t border-stroke px-4 py-3 text-sm text-text-muted" data-acc-panel>
                Siparişler 1-3 iş günü içinde kargoya verilir. Teslimat süresi bölgeye göre değişebilir.
              </div>
            </article>
            <article class="rounded-xl border border-stroke">
              <button class="flex w-full items-center justify-between px-4 py-3 text-left font-medium" data-acc-btn>
                İade Politikası
                <span class="text-text-muted">${icon("chevronDown", "h-4 w-4")}</span>
              </button>
              <div class="hidden border-t border-stroke px-4 py-3 text-sm text-text-muted" data-acc-panel>
                Kullanılmamış ürünlerde 14 gün içinde kolay iade/değişim desteği sunulur.
              </div>
            </article>
          </div>
        </div>
      </div>

      <section data-product-reviews class="mt-10 space-y-5 rounded-2xl border border-stroke bg-surface-900/85 p-5 sm:p-6">
        <div class="flex flex-wrap items-end justify-between gap-3">
          <div class="space-y-1">
            <p class="text-xs uppercase tracking-[0.2em] text-accent-gold">Ürün Yorumları</p>
            <h2 class="text-2xl font-semibold">Sadece ${product.name} için değerlendirmeler</h2>
            <p class="text-sm text-text-muted">Bu ürün için bırakılan gerçek kullanıcı yorumları.</p>
          </div>
          <span class="rounded-full border border-white/12 bg-black/25 px-3 py-1 text-xs text-white/75">${productReviews.length} yorum</span>
        </div>
        <div data-product-reviews-grid class="grid gap-4 md:grid-cols-2">
          ${
            productReviews.length
              ? productReviews.map((review, index) => renderReviewCard(review, index)).join("")
              : '<div class="rounded-2xl border border-dashed border-stroke p-8 text-sm text-text-muted">Bu ürün için henüz yorum bulunmuyor.</div>'
          }
        </div>
      </section>
    </div>
  `;

  function repaintSize() {
    section.querySelectorAll("[data-size]").forEach((button) => {
      const variant = product.variants.find((item) => item.size === button.dataset.size);
      const disabled = variant?.stock <= 0;
      const active = button.dataset.size === selectedSize;
      button.className = `rounded-lg border px-3 py-1.5 text-sm ${
        disabled
          ? "cursor-not-allowed border-stroke text-text-muted/50"
          : active
            ? "border-accent-gold bg-accent-bronze/20"
            : "border-stroke text-text-muted"
      }`;
    });
  }

  function repaintImage() {
    const currentImage = section.querySelector("[data-main-img-current]");
    const nextImage = section.querySelector("[data-main-img-next]");
    const nextSrc = getImageSrc(product, activeImageIndex);
    nextImage.src = nextSrc;
    nextImage.style.display = "";
    nextImage.style.transformOrigin = "50% 50%";
    nextImage.style.transform = "scale(1.01)";
    nextImage.classList.remove("opacity-100");
    nextImage.classList.add("opacity-0");

    requestAnimationFrame(() => {
      currentImage.classList.add("opacity-0");
      nextImage.classList.remove("opacity-0");
      nextImage.classList.add("opacity-100");
      nextImage.style.transform = "scale(1)";
    });

    window.setTimeout(() => {
      currentImage.src = nextSrc;
      currentImage.classList.remove("opacity-0");
      currentImage.style.transformOrigin = "50% 50%";
      currentImage.style.transform = "";
      nextImage.style.display = "none";
      nextImage.classList.remove("opacity-100");
      nextImage.classList.add("opacity-0");
      nextImage.style.transform = "";
    }, 340);

    section.querySelectorAll("[data-thumb]").forEach((thumb) => {
      thumb.classList.toggle("ring-1", Number(thumb.dataset.thumb) === activeImageIndex);
      thumb.classList.toggle("ring-accent-gold", Number(thumb.dataset.thumb) === activeImageIndex);
    });
  }

  const mainImageWrap = section.querySelector("[data-main-image]");
  const mainImage = section.querySelector("[data-main-img-current]");

  mainImageWrap.addEventListener("mousemove", (event) => {
    const rect = mainImageWrap.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    mainImage.style.transformOrigin = `${x}% ${y}%`;
    mainImage.style.transform = "scale(1.4)";
  });

  mainImageWrap.addEventListener("mouseleave", () => {
    mainImage.style.transformOrigin = "50% 50%";
    mainImage.style.transform = "";
  });

  section.querySelector("[data-size-wrap]").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-size]");
    if (!button || button.hasAttribute("disabled")) return;
    selectedSize = button.dataset.size;
    repaintSize();
  });

  section.querySelectorAll("[data-thumb]").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      activeImageIndex = Number(thumb.dataset.thumb);
      repaintImage();
    });
  });

  section.querySelector("[data-main-image]").addEventListener("click", () => {
    createLightboxGallery({
      images: productImages,
      startIndex: activeImageIndex,
    });
  });

  section.querySelector("[data-add-cart]").addEventListener("click", () => {
    const result = store.addToCart({
      productId: product.id,
      qty: 1,
      selectedSize,
    });
    if (!result?.ok) return;
    window.location.hash = "#/cart";
  });

  const scrollReviewsButton = section.querySelector("[data-scroll-reviews]");
  const productReviewsSection = section.querySelector("[data-product-reviews]");
  scrollReviewsButton?.addEventListener("click", () => {
    productReviewsSection?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });

  section.querySelector("[data-accordions]").addEventListener("click", (event) => {
    const button = event.target.closest("[data-acc-btn]");
    if (!button) return;
    const panel = button.parentElement.querySelector("[data-acc-panel]");
    panel.classList.toggle("hidden");
  });

  const productReviewsGrid = section.querySelector("[data-product-reviews-grid]");
  if (productReviews.length && productReviewsGrid) {
    mountReviewCardInteractions(productReviewsGrid, {
      onOpenReview(reviewId) {
        const review = productReviews.find((item) => item.id === reviewId);
        if (!review) return;
        openReviewDetailModal({
          review,
          onImageClick(startIndex) {
            if (!review.images?.length) return;
            openLightboxModal({
              images: review.images.map((url) => ({ url, reviewId: review.id })),
              startIndex,
            });
          },
        });
      },
      onImageClick({ reviewId, imageIndex }) {
        const review = productReviews.find((item) => item.id === reviewId);
        if (!review || !review.images?.length) return;
        openLightboxModal({
          images: review.images.map((url) => ({ url, reviewId: review.id })),
          startIndex: imageIndex,
        });
      },
    });
  }

  return section;
}


