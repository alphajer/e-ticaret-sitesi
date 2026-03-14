import {
  getCategoryImagePool as getCategoryImagePoolFromProvider,
  getCollectionCover as getCollectionCoverFromProvider,
  getCollectionGallery as getCollectionGalleryFromProvider,
  getProductImages,
} from "../utils/images";

export function getCategoryImagePool(category, count = 3) {
  return getCategoryImagePoolFromProvider(category, count);
}

export function getFallbackProductImages(product, count = 3) {
  return getProductImages(product, count);
}

export function getCollectionCoverImage(modelSlug, index = 0) {
  if (index <= 0) return getCollectionCoverFromProvider(modelSlug);
  const gallery = getCollectionGalleryFromProvider(modelSlug, index + 1);
  return gallery[index] || gallery[0] || getCollectionCoverFromProvider(modelSlug);
}

export function getCollectionGallery(modelSlug, count = 3) {
  return getCollectionGalleryFromProvider(modelSlug, count);
}

