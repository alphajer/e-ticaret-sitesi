const TRY_EXTS = [".webp", ".jpg", ".jpeg", ".png"];
const ROTATION_PHOTOS = ["1", "2", "3", "4"];
const MAIN_MENU_PHOTO = "ana menü";

const LOCAL_PHOTO_MODULES = import.meta.glob("../../photos/*.{webp,jpg,jpeg,png}", {
  eager: true,
  import: "default",
});

const URL_RE = /^(https?:\/\/|\/|\.\/|\.\.\/|data:image\/|blob:)/i;
const fallbackObserverByRoot = new WeakMap();
const localPhotoBuckets = new Map();

function unique(list) {
  return [...new Set(list)];
}

function isRenderableUrl(url) {
  return URL_RE.test(String(url || "").trim());
}

function normalizePhotoName(value) {
  return String(value || "")
    .trim()
    .toLocaleLowerCase("tr-TR")
    .replace(/\s+/g, " ");
}

function slugifyPhotoName(value) {
  return normalizePhotoName(value)
    .replace(/[çÇ]/g, "c")
    .replace(/[ğĞ]/g, "g")
    .replace(/[ıİ]/g, "i")
    .replace(/[öÖ]/g, "o")
    .replace(/[şŞ]/g, "s")
    .replace(/[üÜ]/g, "u")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getPhotoKeys(baseName) {
  const normalized = normalizePhotoName(baseName);
  const slug = slugifyPhotoName(baseName);
  return unique([normalized, slug].filter(Boolean));
}

function ensureBucket(key) {
  if (!localPhotoBuckets.has(key)) {
    localPhotoBuckets.set(key, new Map());
  }
  return localPhotoBuckets.get(key);
}

function registerPhoto(baseName, ext, url) {
  getPhotoKeys(baseName).forEach((key) => {
    ensureBucket(key).set(ext, url);
  });
}

function parsePhotoFileMeta(filePath) {
  const normalizedPath = String(filePath || "").replace(/\\/g, "/");
  const rawName = normalizedPath.split("/").pop() || "";
  if (!rawName) return { baseName: "", ext: "" };

  let decodedName = rawName;
  try {
    decodedName = decodeURIComponent(rawName);
  } catch {
    decodedName = rawName;
  }

  const lastDot = decodedName.lastIndexOf(".");
  if (lastDot <= 0) return { baseName: "", ext: "" };
  return {
    baseName: decodedName.slice(0, lastDot),
    ext: decodedName.slice(lastDot).toLowerCase(),
  };
}

Object.entries(LOCAL_PHOTO_MODULES).forEach(([filePath, url]) => {
  const { baseName, ext } = parsePhotoFileMeta(filePath);
  if (!baseName || !ext || typeof url !== "string") return;
  registerPhoto(baseName, ext, url);
});

function getPhotoBucket(baseName) {
  const keys = getPhotoKeys(baseName);
  for (const key of keys) {
    const bucket = localPhotoBuckets.get(key);
    if (bucket) return bucket;
  }
  return null;
}

function buildDirectPhotoUrl(baseName, ext) {
  const encoded = encodeURIComponent(String(baseName || "").trim());
  return `/photos/${encoded}${ext}`;
}

export function resolveLocalPhoto(baseName) {
  const bucket = getPhotoBucket(baseName);
  if (bucket) {
    for (const ext of TRY_EXTS) {
      const candidate = bucket.get(ext);
      if (isRenderableUrl(candidate)) return candidate;
    }
  }

  for (const ext of TRY_EXTS) {
    const direct = buildDirectPhotoUrl(baseName, ext);
    if (isRenderableUrl(direct)) return direct;
  }

  return getInlineImagePlaceholder(baseName || "KAGE ATELIER");
}

export function getLocalPhotoCandidates(baseName) {
  const bucket = getPhotoBucket(baseName);
  const resolved = [];

  if (bucket) {
    TRY_EXTS.forEach((ext) => {
      const candidate = bucket.get(ext);
      if (isRenderableUrl(candidate)) resolved.push(candidate);
    });
  }

  if (resolved.length) return unique(resolved);

  const direct = TRY_EXTS.map((ext) => buildDirectPhotoUrl(baseName, ext)).filter(isRenderableUrl);
  if (direct.length) return unique(direct);

  return [getInlineImagePlaceholder(baseName || "KAGE ATELIER")];
}

function hashString(value) {
  const input = String(value || "");
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function getRotatingPhotoName(index) {
  const length = ROTATION_PHOTOS.length;
  const safeIndex = ((Number(index) || 0) % length + length) % length;
  return ROTATION_PHOTOS[safeIndex];
}

function resolveProductIndex(product) {
  if (Number.isFinite(product?.localPhotoIndex)) {
    return Number(product.localPhotoIndex);
  }
  const idMatch = String(product?.id || "").match(/\d+/);
  if (idMatch) return Math.max(0, Number(idMatch[0]) - 1);
  return 0;
}

function normalizeImageList(images = []) {
  return unique(
    images
      .map((url) => String(url || "").trim())
      .filter((url) => isRenderableUrl(url) || url.startsWith("data:image/")),
  );
}

function ensureImageCount(images, count, placeholderLabel) {
  const total = Math.max(1, Number(count) || 1);
  const normalized = normalizeImageList(images);

  if (!normalized.length) {
    normalized.push(getInlineImagePlaceholder(placeholderLabel));
  }

  const output = [...normalized];
  while (output.length < total) {
    output.push(output[(output.length - normalized.length + normalized.length) % normalized.length]);
  }
  return output.slice(0, total);
}

export function getMainMenuPhoto() {
  return resolveLocalPhoto(MAIN_MENU_PHOTO);
}

export function getMainMenuPhotoPair() {
  const image = getMainMenuPhoto();
  return [image, image];
}

export function getProductPhotoPairByIndex(index) {
  const firstName = getRotatingPhotoName(index);
  const secondName = getRotatingPhotoName(index + 1);
  const first = resolveLocalPhoto(firstName);
  const second = resolveLocalPhoto(secondName);
  return ensureImageCount([first, second], 2, `product-${firstName}`);
}

export function getProductImages(product, count = 3) {
  const provided = normalizeImageList(Array.isArray(product?.images) ? product.images : []);
  const fallback = getProductPhotoPairByIndex(resolveProductIndex(product));
  const source = provided.length ? provided : fallback;
  return ensureImageCount(source, count, product?.name || "KAGE ATELIER");
}

function resolveSeedIndex(seed) {
  return hashString(String(seed || "")) % ROTATION_PHOTOS.length;
}

export function getCollectionCover(collection) {
  const seed =
    typeof collection === "string"
      ? collection
      : collection?.slug || collection?.modelSlug || collection?.id || collection?.name || "collection";
  return resolveLocalPhoto(getRotatingPhotoName(resolveSeedIndex(seed)));
}

export function getCollectionGallery(collection, count = 3) {
  const seed =
    typeof collection === "string"
      ? collection
      : collection?.slug || collection?.modelSlug || collection?.id || collection?.name || "collection";
  const start = resolveSeedIndex(seed);
  const list = Array.from({ length: Math.max(1, Number(count) || 1) }, (_, offset) =>
    resolveLocalPhoto(getRotatingPhotoName(start + offset)),
  );
  return ensureImageCount(list, count, "collection");
}

export function getCategoryImagePool(category, count = 3) {
  const start = resolveSeedIndex(category || "category");
  const list = Array.from({ length: Math.max(1, Number(count) || 1) }, (_, offset) =>
    resolveLocalPhoto(getRotatingPhotoName(start + offset)),
  );
  return ensureImageCount(list, count, "category");
}

export function getHeroImages(count = 4) {
  const total = Math.max(1, Number(count) || 1);
  const images = [getMainMenuPhoto()];
  for (let index = 1; index < total; index += 1) {
    images.push(resolveLocalPhoto(getRotatingPhotoName(index - 1)));
  }
  return ensureImageCount(images, total, "hero");
}

function escapeXml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function getInlineImagePlaceholder(label = "KAGE ATELIER") {
  const safeLabel = escapeXml(label).slice(0, 48);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 900'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#070b12'/><stop offset='100%' stop-color='#101927'/></linearGradient></defs><rect width='1200' height='900' fill='url(#g)'/><rect x='40' y='40' width='1120' height='820' rx='34' fill='none' stroke='#2a3342' stroke-width='2'/><text x='50%' y='48%' text-anchor='middle' fill='#d7b56a' font-family='Inter,Arial,sans-serif' font-size='42' letter-spacing='8'>KAGE ATELIER</text><text x='50%' y='56%' text-anchor='middle' fill='#9aa5b5' font-family='Inter,Arial,sans-serif' font-size='20' letter-spacing='2'>${safeLabel}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function serializeImageChain(images = []) {
  const chain = normalizeImageList(images);
  return chain.map((url) => encodeURIComponent(url)).join(",");
}

function parseImageChain(serialized) {
  return unique(
    String(serialized || "")
      .split(",")
      .map((token) => {
        if (!token) return "";
        try {
          return decodeURIComponent(token);
        } catch {
          return "";
        }
      })
      .filter((url) => isRenderableUrl(url) || url.startsWith("data:image/")),
  );
}

function bindImageFallback(img) {
  if (!img || img.dataset.imageFallbackBound === "true") return;
  img.dataset.imageFallbackBound = "true";

  const chain = parseImageChain(img.dataset.imageChain);
  const srcAttr = String(img.getAttribute("src") || "").trim();
  if ((isRenderableUrl(srcAttr) || srcAttr.startsWith("data:image/")) && !chain.includes(srcAttr)) {
    chain.unshift(srcAttr);
  }

  const placeholder = getInlineImagePlaceholder(img.getAttribute("alt") || "KAGE ATELIER");
  if (!chain.length) chain.push(placeholder);

  function syncIndexFromSrc() {
    const current = String(img.getAttribute("src") || "").trim();
    const index = chain.indexOf(current);
    if (index >= 0) {
      img.dataset.imageChainIndex = String(index);
    } else if (!img.dataset.imageChainIndex) {
      img.dataset.imageChainIndex = "0";
    }
  }

  img.addEventListener("load", syncIndexFromSrc);
  img.addEventListener("error", () => {
    const current = String(img.getAttribute("src") || "").trim();
    let currentIndex = chain.indexOf(current);
    if (currentIndex < 0) {
      currentIndex = Number(img.dataset.imageChainIndex || 0);
    }
    const nextIndex = currentIndex + 1;
    if (nextIndex < chain.length) {
      img.dataset.imageChainIndex = String(nextIndex);
      img.src = chain[nextIndex];
      return;
    }
    img.onerror = null;
    img.src = placeholder;
  });

  if (!srcAttr) {
    img.dataset.imageChainIndex = "0";
    img.src = chain[0];
    return;
  }
  syncIndexFromSrc();
}

export function attachImgFallback(root = document) {
  const scope = root && typeof root.querySelectorAll === "function" ? root : document;
  const images = scope.querySelectorAll("img[data-image-chain]");
  images.forEach(bindImageFallback);

  if (fallbackObserverByRoot.has(scope) || typeof MutationObserver === "undefined") {
    return;
  }

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (!node || node.nodeType !== 1) return;
        if (node.matches?.("img[data-image-chain]")) {
          bindImageFallback(node);
        }
        node
          .querySelectorAll?.("img[data-image-chain]")
          .forEach((image) => bindImageFallback(image));
      });
    });
  });

  observer.observe(scope, { childList: true, subtree: true });
  fallbackObserverByRoot.set(scope, observer);
}
