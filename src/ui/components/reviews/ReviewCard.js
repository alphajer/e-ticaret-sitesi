import { renderRatingStars } from "./ratingStars";

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function renderReviewCard(review, index) {
  const {
    id,
    author,
    text,
    rating,
    dateLabel,
    verified,
    city,
    size,
    fit,
    productName,
    productHref,
    images = [],
  } = review;

  const initials = String(author || "M")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((token) => token[0]?.toUpperCase() || "")
    .join("");

  const metaChips = [size ? `Beden: ${escapeHtml(size)}` : "", fit ? `Fit: ${escapeHtml(fit)}` : ""].filter(Boolean);
  const visibleMeta = metaChips.slice(0, 2);
  const hiddenMetaCount = Math.max(0, metaChips.length - visibleMeta.length);

  return `
    <article
      data-review-card
      data-review-id="${id || index}"
      role="button"
      tabindex="0"
      class="review-card group relative flex h-[232px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#152338]/92 p-4 sm:h-[236px] sm:p-5 lg:h-[240px]"
      aria-label="${escapeHtml(author)} yorumunu aç"
    >
      <div class="review-card-noise pointer-events-none absolute inset-0 rounded-2xl"></div>
      <div class="relative z-10 flex h-full flex-col">
        <header class="review-card-header shrink-0">
          <div class="flex flex-wrap items-center gap-2 text-[11px] text-white/65 sm:text-xs">
            ${renderRatingStars(rating)}
            <span>•</span>
            <span>${escapeHtml(dateLabel)}</span>
            ${
              verified
                ? '<span class="inline-flex items-center rounded-full border border-accent-gold/45 bg-accent-gold/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#f0d79f]">Sipariş teslim edildi</span>'
                : ""
            }
          </div>
        </header>

        <div class="review-card-body min-h-0 flex-1 space-y-2">
          <div data-review-text-wrap class="review-text-wrap min-h-0">
            <p data-review-text class="review-text text-sm text-white/86 transition-all duration-300 ease-out">
              "${escapeHtml(text)}"
            </p>
          </div>
          <button
            type="button"
            data-review-toggle
            class="inline-flex min-h-[34px] items-center rounded-lg border border-white/12 px-3 text-xs font-medium text-white/72 transition hover:border-accent-gold/35 hover:text-white"
          >
            Devamını oku
          </button>
        </div>

        <footer class="review-card-footer mt-2 shrink-0 space-y-2">
          ${
            metaChips.length
              ? `<div class="review-meta-chips flex flex-wrap gap-1.5 text-[11px] text-white/70">
                  ${visibleMeta.map((chip) => `<span class="rounded-full border border-white/12 bg-black/25 px-2 py-0.5">${chip}</span>`).join("")}
                  ${hiddenMetaCount > 0 ? `<span class="rounded-full border border-white/12 bg-black/25 px-2 py-0.5">+${hiddenMetaCount}</span>` : ""}
                </div>`
              : ""
          }
          ${
            images.length
              ? `<div class="review-thumb-row flex items-center gap-2 overflow-hidden">
                  ${images
                    .slice(0, 3)
                    .map(
                      (image, imageIndex) => `
                        <button
                          type="button"
                          data-review-image="${imageIndex}"
                          class="review-thumb-btn h-10 w-10 overflow-hidden rounded-lg border border-white/12 bg-black/30 transition hover:border-accent-gold/45"
                          aria-label="Yorum fotoğrafını aç"
                        >
                          <img src="${image}" alt="${escapeHtml(author)} yorum fotoğrafı" class="h-full w-full object-cover" loading="lazy" />
                        </button>
                      `,
                    )
                    .join("")}
                </div>`
              : ""
          }
          <div class="flex items-end justify-between gap-3">
            <div class="flex min-w-0 items-center gap-2.5">
              <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs font-semibold text-white/80">${escapeHtml(initials)}</span>
              <div class="min-w-0">
                <p class="truncate text-sm font-semibold text-white/92">${escapeHtml(author)}</p>
                <p class="truncate text-xs text-white/60">${escapeHtml(city)}</p>
              </div>
            </div>
            <a href="${productHref}" class="inline-flex min-h-[36px] max-w-[62%] items-center truncate rounded-full border border-accent-gold/35 bg-accent-gold/10 px-3 text-[11px] font-medium text-[#f0d79f] transition hover:border-accent-gold/55 hover:bg-accent-gold/15">
              ${escapeHtml(productName)}
            </a>
          </div>
        </footer>
      </div>
    </article>
  `;
}

export function mountReviewCardInteractions(root, { onImageClick, onOpenReview } = {}) {
  if (!root) return;

  root.addEventListener("click", (event) => {
    const productLink = event.target.closest("a[href]");
    if (productLink) return;

    const imageButton = event.target.closest("[data-review-image]");
    if (imageButton && typeof onImageClick === "function") {
      event.preventDefault();
      event.stopPropagation();
      const card = imageButton.closest("[data-review-card]");
      if (!card) return;
      onImageClick({
        reviewId: card.dataset.reviewId,
        imageIndex: Number(imageButton.dataset.reviewImage || 0),
      });
      return;
    }

    const toggle = event.target.closest("[data-review-toggle]");
    if (toggle) {
      event.preventDefault();
      event.stopPropagation();
      const card = toggle.closest("[data-review-card]");
      if (!card || typeof onOpenReview !== "function") return;
      onOpenReview(card.dataset.reviewId);
      return;
    }

    const card = event.target.closest("[data-review-card]");
    if (!card || typeof onOpenReview !== "function") return;
    onOpenReview(card.dataset.reviewId);
  });

  root.addEventListener("keydown", (event) => {
    const card = event.target.closest("[data-review-card]");
    if (!card || typeof onOpenReview !== "function") return;
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    onOpenReview(card.dataset.reviewId);
  });

  root.querySelectorAll("[data-review-card]").forEach((card) => {
    const text = card.querySelector("[data-review-text]");
    const toggle = card.querySelector("[data-review-toggle]");
    if (!text || !toggle) return;
    if (text.textContent.trim().length < 140) {
      toggle.classList.add("hidden");
    }
  });
}
