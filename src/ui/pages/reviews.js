import { reviews as baseReviews } from "../../data/reviews";
import { mountReviewCardInteractions, renderReviewCard } from "../components/reviews/ReviewCard";
import { renderReviewsGallery, mountReviewsGallery } from "../components/reviews/ReviewsGallery";
import { openLightboxModal } from "../components/reviews/LightboxModal";
import { openReviewDetailModal } from "../components/reviews/ReviewDetailModal";
import { mapReviewsWithDefaults } from "../components/reviews/reviewsMapper";

const PAGE_SIZE = 12;

function bySort(a, b, sortKey) {
  if (sortKey === "high") return b.rating - a.rating;
  if (sortKey === "low") return a.rating - b.rating;
  return 0;
}

export function renderReviewsPage({ store }) {
  const section = document.createElement("section");
  const mapped = mapReviewsWithDefaults(baseReviews, store);
  const totalReviews = (store?.products || []).reduce(
    (acc, item) => acc + Number(item.reviewCount || 0),
    0,
  );

  let sortKey = "new";
  let onlyPhoto = false;
  let onlyVerified = false;
  let ratingFilter = 0;
  let visibleCount = PAGE_SIZE;

  function filtered() {
    return mapped
      .filter((item) => (!onlyPhoto ? true : item.images.length > 0))
      .filter((item) => (!onlyVerified ? true : item.verified))
      .filter((item) => (!ratingFilter ? true : Math.round(item.rating) === ratingFilter))
      .sort((a, b) => bySort(a, b, sortKey));
  }

  function galleryImages(items) {
    return items.flatMap((item) =>
      (item.images || []).map((url) => ({ url, reviewId: item.id })),
    );
  }

  function jumpToReview(id) {
    const card = section.querySelector(`[data-review-id="${id}"]`);
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.add("ring-1", "ring-accent-gold/60");
    setTimeout(() => card.classList.remove("ring-1", "ring-accent-gold/60"), 1200);
  }

  section.innerHTML = `
    <div class="site-container space-y-6 py-8 sm:py-10">
      <p class="text-xs text-white/55"><a href="#/" class="hover:text-white/80">Anasayfa</a> / Yorumlar</p>
      <header class="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0f141c]/85 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5">
        <h1 class="text-3xl sm:text-4xl">Yorumlar</h1>
        <div class="text-sm text-white/80">
          <p class="font-semibold">⭐ 4.8/5 <span class="font-normal text-white/65">(${new Intl.NumberFormat("tr-TR").format(totalReviews)})</span></p>
          <p class="text-white/65">%92 memnuniyet</p>
        </div>
      </header>

      <div data-gallery-slot></div>

      <section class="rounded-2xl border border-white/10 bg-[#0f141c]/85 p-4 sm:p-5">
        <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div class="flex flex-wrap items-center gap-2">
            <label class="text-xs text-white/70">Sırala</label>
            <select data-sort class="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm text-white">
              <option value="new">En yeni</option>
              <option value="high">En yüksek puan</option>
              <option value="low">En düşük puan</option>
            </select>
            <button type="button" data-filter-photo class="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/80">Sadece fotoğraflı</button>
            <button type="button" data-filter-verified class="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/80">Sipariş teslim edildi</button>
            <button type="button" data-clear-filters class="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/80 transition hover:border-accent-gold/45 hover:text-white">Filtreleri temizle</button>
          </div>
          <div data-rating-pills class="flex flex-wrap gap-1.5"></div>
        </div>
      </section>

      <div data-reviews-grid class="grid gap-4 md:grid-cols-2 xl:grid-cols-3"></div>
      <div class="flex justify-center">
        <button data-load-more class="inline-flex min-h-[42px] items-center rounded-full border border-accent-gold/45 bg-accent-gold/10 px-5 text-sm font-semibold text-[#ead3a0]">Daha fazla yükle</button>
      </div>
    </div>
  `;

  const gallerySlot = section.querySelector("[data-gallery-slot]");
  const grid = section.querySelector("[data-reviews-grid]");
  const loadMore = section.querySelector("[data-load-more]");
  const sortSelect = section.querySelector("[data-sort]");
  const photoBtn = section.querySelector("[data-filter-photo]");
  const verifiedBtn = section.querySelector("[data-filter-verified]");
  const clearBtn = section.querySelector("[data-clear-filters]");
  const ratingPills = section.querySelector("[data-rating-pills]");

  function syncFilterButtons() {
    photoBtn.classList.toggle("border-accent-gold/45", onlyPhoto);
    photoBtn.classList.toggle("bg-accent-gold/10", onlyPhoto);
    photoBtn.classList.toggle("text-[#ead3a0]", onlyPhoto);

    verifiedBtn.classList.toggle("border-accent-gold/45", onlyVerified);
    verifiedBtn.classList.toggle("bg-accent-gold/10", onlyVerified);
    verifiedBtn.classList.toggle("text-[#ead3a0]", onlyVerified);
  }

  function drawRatingPills() {
    const pills = [5, 4, 3, 2, 1];
    ratingPills.innerHTML = `
      <button type="button" data-rate="0" class="rounded-full border px-3 py-1.5 text-xs ${ratingFilter === 0 ? "border-accent-gold/45 bg-accent-gold/10 text-[#ead3a0]" : "border-white/15 text-white/70"}">Tümü</button>
      ${pills
        .map(
          (rate) =>
            `<button type="button" data-rate="${rate}" class="rounded-full border px-3 py-1.5 text-xs ${ratingFilter === rate ? "border-accent-gold/45 bg-accent-gold/10 text-[#ead3a0]" : "border-white/15 text-white/70"}">${rate}★</button>`,
        )
        .join("")}
    `;
  }

  function renderGalleryAndList() {
    const source = filtered();
    const images = galleryImages(source);
    gallerySlot.innerHTML = renderReviewsGallery(images);
    grid.innerHTML = source
      .slice(0, visibleCount)
      .map((review, index) => renderReviewCard(review, index))
      .join("");
    loadMore.classList.toggle("hidden", visibleCount >= source.length);

    mountReviewCardInteractions(grid, {
      onOpenReview(reviewId) {
        const review = source.find((item) => item.id === reviewId);
        if (!review) return;
        openReviewDetailModal({
          review,
          onImageClick(startIndex) {
            openLightboxModal({
              images: (review.images || []).map((url) => ({ url, reviewId: review.id })),
              startIndex,
              onJumpToReview: jumpToReview,
            });
          },
        });
      },
      onImageClick({ reviewId, imageIndex }) {
        const review = source.find((item) => item.id === reviewId);
        if (!review || !review.images.length) return;
        openLightboxModal({
          images: review.images.map((url) => ({ url, reviewId: review.id })),
          startIndex: imageIndex,
          onJumpToReview: jumpToReview,
        });
      },
    });

    mountReviewsGallery(section, {
      onOpen(startIndex) {
        openLightboxModal({
          images,
          startIndex,
          onJumpToReview: jumpToReview,
        });
      },
    });
  }

  drawRatingPills();
  syncFilterButtons();
  renderGalleryAndList();

  sortSelect.addEventListener("change", () => {
    sortKey = sortSelect.value;
    visibleCount = PAGE_SIZE;
    renderGalleryAndList();
  });
  photoBtn.addEventListener("click", () => {
    onlyPhoto = !onlyPhoto;
    syncFilterButtons();
    visibleCount = PAGE_SIZE;
    renderGalleryAndList();
  });
  verifiedBtn.addEventListener("click", () => {
    onlyVerified = !onlyVerified;
    syncFilterButtons();
    visibleCount = PAGE_SIZE;
    renderGalleryAndList();
  });
  clearBtn.addEventListener("click", () => {
    sortKey = "new";
    onlyPhoto = false;
    onlyVerified = false;
    ratingFilter = 0;
    visibleCount = PAGE_SIZE;
    sortSelect.value = "new";
    drawRatingPills();
    syncFilterButtons();
    renderGalleryAndList();
  });
  ratingPills.addEventListener("click", (event) => {
    const button = event.target.closest("[data-rate]");
    if (!button) return;
    ratingFilter = Number(button.dataset.rate || 0);
    visibleCount = PAGE_SIZE;
    drawRatingPills();
    renderGalleryAndList();
  });
  loadMore.addEventListener("click", () => {
    visibleCount += 10;
    renderGalleryAndList();
  });

  return section;
}
