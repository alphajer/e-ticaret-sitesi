export function openLightboxModal({ images = [], startIndex = 0, onJumpToReview } = {}) {
  if (!images.length) return { close() {} };

  const previousOverflow = document.body.style.overflow;
  const overlay = document.createElement("div");
  overlay.className = "fixed inset-0 z-[220] flex items-center justify-center bg-black/90 px-3 py-4";

  let index = Math.max(0, Math.min(images.length - 1, startIndex));

  function close() {
    document.body.style.overflow = previousOverflow;
    document.removeEventListener("keydown", onKeyDown);
    overlay.remove();
  }

  function view() {
    const item = images[index];
    overlay.innerHTML = `
      <div class="relative w-full max-w-5xl rounded-2xl border border-white/12 bg-[#111c2d]/95 p-3 sm:p-4">
        <div class="mb-3 flex items-center justify-end">
          <button
            type="button"
            data-close
            class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-accent-gold/40 hover:text-white"
            aria-label="Kapat"
          >
            ✕
          </button>
        </div>
        <div class="grid gap-3 lg:grid-cols-[1fr_auto]">
          <div class="relative overflow-hidden rounded-xl border border-white/12 bg-black/35">
            <img src="${item.url}" alt="Yorum fotoğrafı" class="max-h-[72vh] w-full object-contain" />
            <button
              type="button"
              data-prev
              class="absolute left-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white/85"
              aria-label="Önceki fotoğraf"
            >
              ‹
            </button>
            <button
              type="button"
              data-next
              class="absolute right-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white/85"
              aria-label="Sonraki fotoğraf"
            >
              ›
            </button>
          </div>
          <div class="space-y-3">
            <div class="grid max-h-[60vh] grid-cols-3 gap-2 overflow-auto pr-1 sm:grid-cols-4 lg:grid-cols-1">
              ${images
                .map(
                  (image, thumbIndex) => `
                    <button type="button" data-thumb="${thumbIndex}" class="h-14 w-14 overflow-hidden rounded-lg border ${thumbIndex === index ? "border-accent-gold/55" : "border-white/12"}">
                      <img src="${image.url}" alt="Fotoğraf ${thumbIndex + 1}" class="h-full w-full object-cover" />
                    </button>
                  `,
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function update(delta) {
    index = (index + delta + images.length) % images.length;
    view();
  }

  function onKeyDown(event) {
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") update(-1);
    if (event.key === "ArrowRight") update(1);
  }

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      close();
      return;
    }

    if (event.target.closest("[data-close]")) {
      onJumpToReview?.(images[index].reviewId);
      close();
      return;
    }

    if (event.target.closest("[data-prev]")) {
      update(-1);
      return;
    }

    if (event.target.closest("[data-next]")) {
      update(1);
      return;
    }

    const thumb = event.target.closest("[data-thumb]");
    if (!thumb) return;
    index = Number(thumb.dataset.thumb || 0);
    view();
  });

  document.body.style.overflow = "hidden";
  document.addEventListener("keydown", onKeyDown);
  document.body.append(overlay);
  view();

  return { close };
}
