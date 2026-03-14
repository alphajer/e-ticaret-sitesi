import { initCarousel } from "../../../utils/carousel";

export function renderReviewsGallery(images = []) {
  if (!images.length) return "";
  return `
    <section class="space-y-3 rounded-2xl border border-white/10 bg-[#142033]/85 p-4 sm:p-5">
      <div class="flex items-center justify-between gap-3">
        <h2 class="text-xl sm:text-2xl">Fotoğraflı Yorumlar</h2>
        <p class="text-xs uppercase tracking-[0.12em] text-white/65">${images.length} foto</p>
      </div>
      <div data-carousel-reviews-gallery class="group relative">
        <div class="overflow-hidden">
          <div data-carousel-track>
            ${images
              .map(
                (item, index) => `
                  <div data-slide>
                    <button type="button" data-gallery-open="${index}" class="h-24 w-full overflow-hidden rounded-xl border border-white/12 bg-black/25 transition hover:border-accent-gold/45">
                      <img src="${item.url}" alt="Yorum fotoğrafı ${index + 1}" class="h-full w-full object-cover" loading="lazy" />
                    </button>
                  </div>
                `,
              )
              .join("")}
          </div>
        </div>
        <button data-prev aria-label="Önceki fotoğraf" class="absolute left-2 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white/90 transition md:opacity-0 md:group-hover:opacity-100">‹</button>
        <button data-next aria-label="Sonraki fotoğraf" class="absolute right-2 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white/90 transition md:opacity-0 md:group-hover:opacity-100">›</button>
      </div>
    </section>
  `;
}

export function mountReviewsGallery(root, { onOpen } = {}) {
  const galleryRoot = root.querySelector("[data-carousel-reviews-gallery]");
  if (!galleryRoot) return;
  initCarousel(galleryRoot, {
    breakpoints: { 0: 3, 768: 4, 1200: 6 },
    gap: 10,
  });
  galleryRoot.addEventListener("click", (event) => {
    const button = event.target.closest("[data-gallery-open]");
    if (!button) return;
    onOpen?.(Number(button.dataset.galleryOpen || 0));
  });
}
