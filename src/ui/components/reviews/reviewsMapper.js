import { getProductImages } from "../../../utils/images";

const fallbackCities = ["İstanbul", "Ankara", "İzmir", "Bursa", "Kocaeli", "Antalya"];
const fallbackDates = ["2 gün önce", "4 gün önce", "1 hafta önce", "9 gün önce", "12 gün önce"];

export function mapReviewsWithDefaults(reviews = [], store) {
  return reviews.map((item, index) => {
    const explicitProduct = item.productId
      ? store.getProductById(item.productId)
      : null;
    const product = explicitProduct || store.products[index % store.products.length];
    const model = store.getModelBySlug(product.modelSlug);
    const baseImages = Array.isArray(item.images) ? item.images : [];
    const generatedImages = getProductImages(product, 3);

    return {
      id: item.id || `rv-${index + 1}`,
      author: item.author || "Misafir",
      text: item.text || "",
      rating: Number(item.rating) || 5,
      dateLabel: item.date || fallbackDates[index % fallbackDates.length],
      verified: typeof item.verified === "boolean" ? item.verified : index % 2 === 0,
      city: item.city || fallbackCities[index % fallbackCities.length],
      size: item.meta?.size || "",
      fit: item.meta?.fit || "",
      productId: product.id,
      productName: item.productLabel || `${model?.name || "Koleksiyon"} ${product.name}`,
      productHref: item.productHref || `#/product/${product.id}`,
      images: baseImages.length ? baseImages : (index % 3 === 0 ? generatedImages : []),
    };
  });
}
