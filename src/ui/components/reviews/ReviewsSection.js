import { initCarousel } from "../../../utils/carousel";
import { mountReviewCardInteractions, renderReviewCard } from "./ReviewCard";
import { mapReviewsWithDefaults } from "./reviewsMapper";
import { openReviewDetailModal } from "./ReviewDetailModal";
import { openLightboxModal } from "./LightboxModal";

const HOME_PREVIEW_LIMIT = 5;

export function renderReviewsSection({ reviews = [], store }) {
  const items = mapReviewsWithDefaults(reviews, store).slice(0, HOME_PREVIEW_LIMIT);
  const avg = 4.8;
  const satisfaction = 92;

  return `
    <section class="space-y-7 py-3 sm:py-4">
      <header class="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#142033]/85 p-4 sm:p-5 lg:flex-row lg:items-start lg:justify-between">
        <div class="space-y-2">
          <p class="text-xs uppercase tracking-[0.2em] text-accent-gold">Topluluk</p>
          <h2 class="text-2xl leading-none sm:text-3xl">Savaşçıların Tercihi</h2>
          <p class="max-w-2xl text-sm leading-6 text-white/72">Premium parçaların sahadaki gerçek performansını, kullanıcı deneyimleriyle keşfet.</p>
        </div>
        <div class="space-y-1 text-sm text-white/80">
          <p class="font-semibold text-white">⭐ ${avg.toFixed(1)}/5</p>
          <p class="text-white/65">%${satisfaction} memnuniyet oranı</p>
          <a href="#/reviews" class="inline-flex min-h-[36px] items-center text-xs uppercase tracking-[0.12em] text-accent-gold transition hover:text-[#f2dcaa]">Tüm yorumları gör</a>
        </div>
      </header>

      <div data-carousel-reviews-premium class="space-y-4" tabindex="0" aria-label="Kullanıcı yorumları kaydırıcısı">
        <div class="overflow-hidden">
          <div data-carousel-track class="items-stretch">
            ${items.map((review) => `<div data-slide class="review-slide">${renderReviewCard(review)}</div>`).join("")}
          </div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <button data-prev aria-label="Önceki yorum" class="inline-flex min-h-[40px] items-center rounded-full border border-white/12 bg-black/30 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-white/80 transition hover:border-accent-gold/45 hover:shadow-[0_0_0_1px_rgba(214,175,95,0.22),0_8px_22px_rgba(0,0,0,0.35)]">Önceki</button>
            <button data-next aria-label="Sonraki yorum" class="inline-flex min-h-[40px] items-center rounded-full border border-white/12 bg-black/30 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-white/80 transition hover:border-accent-gold/45 hover:shadow-[0_0_0_1px_rgba(214,175,95,0.22),0_8px_22px_rgba(0,0,0,0.35)]">Sonraki</button>
          </div>
          <div data-dots class="flex items-center gap-1.5"></div>
        </div>
      </div>
    </section>
  `;
}

export function mountReviewsSection(root, { reviews = [], store } = {}) {
  if (!root) return;
  const carouselRoot = root.querySelector("[data-carousel-reviews-premium]");
  if (!carouselRoot) return;
  const items = mapReviewsWithDefaults(reviews, store).slice(0, HOME_PREVIEW_LIMIT);

  initCarousel(carouselRoot, {
    breakpoints: { 0: 1, 768: 2, 1200: 3 },
    gap: 16,
    dotClass:
      "h-2 w-2 rounded-full border border-white/20 bg-white/10 data-[active=true]:border-accent-gold data-[active=true]:bg-accent-gold transition",
  });

  mountReviewCardInteractions(carouselRoot, {
    onOpenReview(reviewId) {
      const found = items.find((item) => item.id === reviewId);
      if (!found) return;
      openReviewDetailModal({
        review: found,
        onImageClick(startIndex) {
          if (!found.images?.length) return;
          openLightboxModal({
            images: found.images.map((url) => ({ url, reviewId: found.id })),
            startIndex,
          });
        },
      });
    },
    onImageClick({ reviewId, imageIndex }) {
      const found = items.find((item) => item.id === reviewId);
      if (!found || !found.images?.length) return;
      openLightboxModal({
        images: found.images.map((url) => ({ url, reviewId: found.id })),
        startIndex: imageIndex,
      });
    },
  });
}
