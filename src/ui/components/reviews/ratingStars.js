export function renderRatingStars(rating = 5) {
  const normalized = Math.max(0, Math.min(5, Number(rating) || 0));
  const full = Math.round(normalized);
  return `
    <span class="inline-flex items-center gap-0.5" aria-label="${normalized.toFixed(1)} / 5">
      ${new Array(5)
        .fill(0)
        .map(
          (_, index) =>
            `<span class="${index < full ? "text-accent-gold" : "text-white/20"}">★</span>`,
        )
        .join("")}
    </span>
  `;
}
