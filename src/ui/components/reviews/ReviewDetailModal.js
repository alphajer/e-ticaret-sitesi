export function openReviewDetailModal({ review, onImageClick } = {}) {
  if (!review) return { close() {} };
  const previousOverflow = document.body.style.overflow;

  const overlay = document.createElement("div");
  overlay.className =
    "fixed inset-0 z-[170] flex items-end justify-center bg-black/90 p-0 sm:items-center sm:p-4";

  function close() {
    document.body.style.overflow = previousOverflow;
    document.removeEventListener("keydown", onKeyDown);
    overlay.remove();
  }

  function onKeyDown(event) {
    if (event.key === "Escape") close();
  }

  overlay.innerHTML = `
    <div class="w-full rounded-t-2xl border border-white/12 bg-[#111c2d] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.7)] sm:max-h-[84vh] sm:max-w-3xl sm:rounded-2xl sm:p-5">
      <div class="mb-3 flex items-center justify-between">
        <div class="text-sm text-white/75">
          <span class="text-accent-gold">★ ${Number(review.rating || 0).toFixed(1)}</span>
          <span class="mx-2">•</span>
          <span>${review.dateLabel}</span>
          ${review.verified ? '<span class="ml-2 inline-flex rounded-full border border-accent-gold/45 bg-accent-gold/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] text-[#f0d79f]">Sipariş teslim edildi</span>' : ""}
        </div>
        <button type="button" data-close class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80" aria-label="Kapat">✕</button>
      </div>
      ${
        review.images?.length
          ? `<div class="mb-3">
              <div class="review-modal-photos relative overflow-hidden rounded-xl border border-white/12">
                <div data-photo-track class="flex gap-2 overflow-x-auto p-2">
                  ${review.images
                    .map(
                      (url, index) => `
                        <button type="button" data-photo="${index}" class="h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-black/25" aria-label="Fotoğrafı aç">
                          <img src="${url}" alt="Yorum fotoğrafı ${index + 1}" class="h-full w-full object-cover" loading="lazy" />
                        </button>
                      `,
                    )
                    .join("")}
                </div>
              </div>
            </div>`
          : ""
      }
      <div class="max-h-[58vh] overflow-auto pr-1">
        <p class="text-base leading-8 text-white/90">${review.text}</p>
        <div class="mt-4 flex flex-wrap gap-2 text-xs text-white/70">
          ${review.size ? `<span class="rounded-full border border-white/15 bg-black/25 px-2 py-1">Beden: ${review.size}</span>` : ""}
          ${review.fit ? `<span class="rounded-full border border-white/15 bg-black/25 px-2 py-1">Fit: ${review.fit}</span>` : ""}
          <span class="rounded-full border border-accent-gold/35 bg-accent-gold/10 px-2 py-1 text-[#f0d79f]">${review.productName}</span>
        </div>
        <p class="mt-4 text-sm text-white/70">${review.author} • ${review.city}</p>
      </div>
    </div>
  `;

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay || event.target.closest("[data-close]")) {
      close();
      return;
    }
    const photo = event.target.closest("[data-photo]");
    if (!photo) return;
    onImageClick?.(Number(photo.dataset.photo || 0));
  });

  document.body.style.overflow = "hidden";
  document.addEventListener("keydown", onKeyDown);
  document.body.append(overlay);
  return { close };
}
