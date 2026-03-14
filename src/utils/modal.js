import { attachImgFallback, serializeImageChain } from "./images";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function createModal({ title, body, onClose }) {
  const overlay = document.createElement("div");
  overlay.className =
    "fixed inset-0 z-[120] bg-black/70 backdrop-blur-sm px-4 py-8 flex items-center justify-center";
  overlay.innerHTML = `
    <div role="dialog" aria-modal="true" aria-label="${title}" class="w-full max-w-2xl rounded-2xl border border-stroke bg-surface-900 shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_24px_70px_rgba(0,0,0,0.52)]">
      <header class="flex items-center justify-between border-b border-stroke px-5 py-4">
        <h2 class="font-semibold tracking-wide">${title}</h2>
        <button type="button" data-close class="rounded-lg border border-stroke px-2 py-1 text-text-muted hover:text-text-primary hover:border-stroke-soft">Kapat</button>
      </header>
      <div class="p-5">${body}</div>
    </div>
  `;

  const dialog = overlay.firstElementChild;
  const closeButton = overlay.querySelector("[data-close]");

  function close() {
    document.removeEventListener("keydown", handleKey);
    overlay.remove();
    onClose?.();
  }

  function trapFocus(event) {
    if (event.key !== "Tab") return;
    const focusables = Array.from(dialog.querySelectorAll(FOCUSABLE));
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleKey(event) {
    if (event.key === "Escape") close();
    trapFocus(event);
  }

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) close();
  });
  closeButton.addEventListener("click", close);
  document.addEventListener("keydown", handleKey);
  document.body.append(overlay);
  const firstFocusable = dialog.querySelector(FOCUSABLE);
  firstFocusable?.focus();

  return { close, element: overlay };
}

export function createSizePickerModal({ product, onConfirm }) {
  const variants = (product.variants || []).filter((variant) => variant.stock >= 0);
  let selectedSize = "";
  const body = `
    <div class="space-y-4">
      <p class="text-sm text-text-muted">${product.name} için beden seçin.</p>
      <div data-size-list class="flex flex-wrap gap-2">
        ${variants
          .map((variant, index) => {
            const disabled = variant.stock <= 0;
            return `
              <button
                type="button"
                data-size="${variant.size}"
                ${disabled ? "disabled" : ""}
                class="rounded-lg border px-3 py-2 text-sm ${
                  disabled
                    ? "cursor-not-allowed border-stroke text-text-muted/50"
                    : "border-stroke text-text-muted hover:border-accent-bronze"
                }"
                ${index === 0 && !disabled ? 'data-first-active="true"' : ""}
              >
                ${variant.size}${disabled ? " (Tükendi)" : ""}
              </button>
            `;
          })
          .join("")}
      </div>
      <button type="button" data-confirm disabled class="w-full rounded-xl border border-accent-bronze bg-accent-bronze/15 px-4 py-2.5 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-glow transition">
        Sepete Ekle
      </button>
    </div>
  `;

  const modal = createModal({
    title: "Beden Seç",
    body,
  });
  const sizeList = modal.element.querySelector("[data-size-list]");
  const confirmButton = modal.element.querySelector("[data-confirm]");

  function paint(size) {
    sizeList.querySelectorAll("button[data-size]").forEach((button) => {
      const active = button.dataset.size === size;
      const disabled = button.hasAttribute("disabled");
      button.className = `rounded-lg border px-3 py-2 text-sm ${
        disabled
          ? "cursor-not-allowed border-stroke text-text-muted/50"
          : active
            ? "border-accent-gold bg-accent-bronze/15 text-text-primary"
            : "border-stroke text-text-muted hover:border-accent-bronze"
      }`;
    });
    confirmButton.disabled = !size;
  }

  sizeList.addEventListener("click", (event) => {
    const target = event.target.closest("button[data-size]");
    if (!target || target.hasAttribute("disabled")) return;
    selectedSize = target.dataset.size;
    paint(selectedSize);
  });

  confirmButton.addEventListener("click", () => {
    if (!selectedSize) return;
    onConfirm(selectedSize);
    modal.close();
  });

  const firstActive = sizeList.querySelector('[data-first-active="true"]');
  firstActive?.focus();

  return modal;
}

export function createLightboxGallery({ images, startIndex = 0, renderImage }) {
  const items = Array.isArray(images) ? images : [];
  if (!items.length) return null;

  const overlay = document.createElement("div");
  overlay.className =
    "fixed inset-0 z-[130] bg-black/80 backdrop-blur-sm flex items-center justify-center px-3 py-4";
  overlay.innerHTML = `
    <div role="dialog" aria-modal="true" aria-label="ürün galerisi" class="relative w-full max-w-6xl rounded-2xl border border-stroke bg-surface-900/95 shadow-card">
      <button type="button" data-close class="absolute right-3 top-3 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full border border-stroke bg-bg-900/80 text-text-primary transition hover:border-stroke-soft">✕</button>
      <div class="relative">
        <button type="button" data-prev class="absolute left-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke bg-bg-900/70 transition hover:bg-accent-bronze/20">‹</button>
        <button type="button" data-next class="absolute right-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke bg-bg-900/70 transition hover:bg-accent-bronze/20">›</button>
        <div data-stage class="group relative h-[70vh] overflow-hidden rounded-t-2xl bg-bg-900">
          <img data-image-current alt="Galeri görseli" class="absolute inset-0 h-full w-full select-none object-contain transition-[opacity,transform] duration-150" draggable="false" />
          <img data-image-next alt="Galeri görseli" class="absolute inset-0 h-full w-full select-none object-contain opacity-0 transition-[opacity,transform] duration-200" draggable="false" style="display:none;" />
        </div>
      </div>
      <div data-thumbs class="grid grid-cols-4 gap-2 border-t border-stroke p-3 sm:grid-cols-6 lg:grid-cols-8"></div>
    </div>
  `;

  const closeButton = overlay.querySelector("[data-close]");
  const prevButton = overlay.querySelector("[data-prev]");
  const nextButton = overlay.querySelector("[data-next]");
  const image = overlay.querySelector("[data-image-current]");
  const nextImage = overlay.querySelector("[data-image-next]");
  const stage = overlay.querySelector("[data-stage]");
  const thumbs = overlay.querySelector("[data-thumbs]");

  let index = ((startIndex % items.length) + items.length) % items.length;
  let scale = 1;
  let panX = 0;
  let panY = 0;
  let dragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragBaseX = 0;
  let dragBaseY = 0;
  const prevBodyOverflow = document.body.style.overflow;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function resolveImageSrc(value) {
    if (typeof renderImage === "function") return renderImage(value);
    return value;
  }

  const imageChain = serializeImageChain(items.map((item) => resolveImageSrc(item)));
  image.dataset.imageChain = imageChain;
  nextImage.dataset.imageChain = imageChain;

  function applyTransform() {
    image.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
    image.style.cursor = scale > 1 ? (dragging ? "grabbing" : "grab") : "default";
  }

  function resetZoom() {
    scale = 1;
    panX = 0;
    panY = 0;
    applyTransform();
  }

  function renderThumbs() {
    thumbs.innerHTML = items
      .map(
        (item, itemIndex) => `
          <button type="button" data-thumb="${itemIndex}" class="group relative h-14 overflow-hidden rounded-lg border ${
            itemIndex === index ? "border-accent-gold ring-1 ring-accent-gold/50" : "border-stroke"
          }">
            <img src="${resolveImageSrc(item)}" data-image-chain="${imageChain}" alt="Thumbnail ${itemIndex + 1}" class="h-full w-full object-cover" />
          </button>
        `,
      )
      .join("");
    attachImgFallback(thumbs);
  }

  function renderInitial() {
    image.src = resolveImageSrc(items[index]);
    image.classList.remove("opacity-0");
    nextImage.style.display = "none";
    renderThumbs();
    attachImgFallback(overlay);
    resetZoom();
  }

  function crossfadeTo(targetIndex) {
    index = ((targetIndex % items.length) + items.length) % items.length;
    const targetSrc = resolveImageSrc(items[index]);
    nextImage.src = targetSrc;
    nextImage.style.display = "";
    nextImage.style.transform = "scale(1.02)";
    nextImage.classList.add("opacity-0");
    requestAnimationFrame(() => {
      image.classList.add("opacity-0");
      nextImage.classList.remove("opacity-0");
      nextImage.classList.add("opacity-100");
      nextImage.style.transform = "scale(1)";
    });

    window.setTimeout(() => {
      image.src = targetSrc;
      image.classList.remove("opacity-0");
      image.style.transform = "";
      image.style.transformOrigin = "50% 50%";
      nextImage.style.display = "none";
      nextImage.classList.remove("opacity-100");
      nextImage.classList.add("opacity-0");
      nextImage.style.transform = "";
      renderThumbs();
      resetZoom();
    }, 210);
  }

  function move(step) {
    const nextIndex = (index + step + items.length) % items.length;
    crossfadeTo(nextIndex);
  }

  function onMouseMove(event) {
    if (!dragging) return;
    panX = dragBaseX + (event.clientX - dragStartX);
    panY = dragBaseY + (event.clientY - dragStartY);
    applyTransform();
  }

  function onMouseUp() {
    if (!dragging) return;
    dragging = false;
    applyTransform();
  }

  function close() {
    document.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", onMouseUp);
    document.body.style.overflow = prevBodyOverflow;
    overlay.remove();
  }

  function onKeyDown(event) {
    if (event.key === "Escape") close();
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  }

  closeButton.addEventListener("click", close);
  prevButton.addEventListener("click", () => move(-1));
  nextButton.addEventListener("click", () => move(1));
  thumbs.addEventListener("click", (event) => {
    const thumb = event.target.closest("[data-thumb]");
    if (!thumb) return;
    crossfadeTo(Number(thumb.dataset.thumb));
  });

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) close();
  });

  stage.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      const delta = event.deltaY > 0 ? -0.15 : 0.15;
      scale = clamp(Number((scale + delta).toFixed(2)), 1, 2.5);
      if (scale === 1) {
        panX = 0;
        panY = 0;
      }
      applyTransform();
    },
    { passive: false },
  );

  stage.addEventListener("dblclick", () => {
    scale = scale === 1 ? 2 : 1;
    if (scale === 1) {
      panX = 0;
      panY = 0;
    }
    applyTransform();
  });

  stage.addEventListener("mousedown", (event) => {
    if (scale <= 1) return;
    dragging = true;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    dragBaseX = panX;
    dragBaseY = panY;
    applyTransform();
  });

  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mouseup", onMouseUp);

  document.addEventListener("keydown", onKeyDown);
  document.body.style.overflow = "hidden";
  document.body.append(overlay);
  renderInitial();
  closeButton.focus();

  return { close, element: overlay };
}
