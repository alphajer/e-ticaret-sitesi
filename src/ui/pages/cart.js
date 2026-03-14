import { formatTRY } from "../../utils/money";
import { icon } from "../components";
import { getProductImages, serializeImageChain } from "../../utils/images";

function getCartImages(product) {
  return getProductImages(product, 3);
}

export function renderCartPage({ store }) {
  const section = document.createElement("section");

  function render(couponMessage = "") {
    const summary = store.getCartSummary();
    const count = store.getCartCount();
    const state = store.getState();
    const couponCode = state.coupon?.code || "";

    section.innerHTML = `
      <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div class="grid gap-8 lg:grid-cols-[1.7fr_1fr]">
          <section class="space-y-4">
            <header class="flex items-center justify-between">
              <h1 class="text-3xl font-bold">Sepetim (${count})</h1>
              <a href="#/discover" class="text-sm text-text-muted transition hover:text-accent-gold">Alışverişe devam et</a>
            </header>
            <div class="space-y-4" data-lines>
              ${
                summary.items.length
                  ? summary.items
                      .map(
                        (line) => `
                    <article class="grid gap-4 rounded-2xl border border-stroke bg-surface-900 p-4 shadow-card sm:grid-cols-[132px_1fr_auto]">
                      <div class="h-28 overflow-hidden rounded-xl border border-stroke-soft bg-bg-900/70">
                        <img src="${getCartImages(line.product)[0]}" data-image-chain="${serializeImageChain(getCartImages(line.product))}" alt="${line.product.name}" class="h-full w-full object-cover" loading="lazy" />
                      </div>
                      <div class="space-y-2">
                        <a href="#/product/${line.product.id}" class="font-semibold transition hover:text-accent-gold">${line.product.name}</a>
                        <p class="text-xs text-text-muted">Beden: ${line.selectedSize || "STD"}</p>
                        <p class="text-sm text-accent-gold">${formatTRY(line.product.priceTRY)}</p>
                        <div class="inline-flex items-center rounded-full border border-stroke bg-bg-900/70 px-1 py-1">
                          <button data-decrease="${line.lineId}" class="rounded-full px-3 py-1 text-sm transition hover:bg-surface-850">-</button>
                          <span class="px-3 text-sm">${line.qty}</span>
                          <button data-increase="${line.lineId}" class="rounded-full px-3 py-1 text-sm transition hover:bg-surface-850">+</button>
                        </div>
                      </div>
                      <div class="flex flex-col items-end justify-between">
                        <p class="font-semibold">${formatTRY(line.lineTotal)}</p>
                        <button data-remove="${line.lineId}" class="inline-flex items-center gap-1 text-xs text-danger-soft transition hover:text-danger">${icon("trash", "h-3.5 w-3.5")} Kaldır</button>
                      </div>
                    </article>
                  `,
                      )
                      .join("")
                  : '<div class="rounded-2xl border border-dashed border-stroke p-10 text-center text-text-muted">Sepetiniz boş.</div>'
              }
            </div>
          </section>
          <aside class="h-fit space-y-4 rounded-2xl border border-stroke bg-surface-900 p-5 shadow-glow lg:sticky lg:top-24">
            <h2 class="text-xl font-semibold">Sipariş Özeti</h2>
            <form data-coupon-form class="space-y-2 rounded-xl border border-stroke bg-bg-900/70 p-3">
              <label class="block text-xs uppercase tracking-[0.16em] text-text-muted">Kupon Kodu</label>
              <div class="flex gap-2">
                <input name="coupon" value="${couponCode}" placeholder="" class="w-full rounded-lg border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
                <button class="rounded-lg border border-accent-bronze px-3 py-2 text-sm hover:bg-accent-bronze/15 transition">Uygula</button>
              </div>
              ${couponMessage ? `<p class="text-xs ${couponMessage.includes("geçersiz") ? "text-danger-soft" : "text-accent-gold"}">${couponMessage}</p>` : ""}
            </form>
            <div class="space-y-2 text-sm">
              <div class="flex items-center justify-between text-text-muted">
                <span>Ara Toplam</span>
                <span>${formatTRY(summary.subtotal)}</span>
              </div>
              <div class="flex items-center justify-between text-text-muted">
                <span>İndirim</span>
                <span>-${formatTRY(summary.discountValue)}</span>
              </div>
              <div class="space-y-1 rounded-lg border border-stroke bg-bg-900/45 px-3 py-2">
                <div class="flex items-center justify-between text-text-muted">
                  <span>Kargo</span>
                  <span class="text-accent-gold">Ücretsiz</span>
                </div>
                <p class="text-xs text-text-muted">Premium müşteriler kargo ücreti ödemez.</p>
              </div>
              <div class="flex items-center justify-between border-t border-stroke pt-2 font-semibold">
                <span>Toplam</span>
                <span class="text-accent-gold">${formatTRY(summary.total)}</span>
              </div>
            </div>
            <a href="#/checkout" class="flex w-full items-center justify-center gap-2 rounded-xl border border-accent-bronze bg-accent-bronze/15 px-4 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-glow ${
              !summary.items.length ? "pointer-events-none opacity-40" : ""
            }">
              ALIŞVERİŞİ TAMAMLA ${icon("arrowRight", "h-4 w-4")}
            </a>
            <div class="grid gap-2 border-t border-stroke pt-3 text-xs text-text-muted">
              <p class="flex items-center gap-2">${icon("shield", "h-4 w-4")} Güvenli sipariş altyapısı</p>
              <p class="flex items-center gap-2">${icon("truck", "h-4 w-4")} Hızlı hazırlık ve kargo</p>
              <p class="flex items-center gap-2">${icon("check", "h-4 w-4")} Kolay iade/değişim</p>
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  render();

  section.addEventListener("submit", (event) => {
    const form = event.target.closest("[data-coupon-form]");
    if (!form) return;
    event.preventDefault();
    const code = new FormData(form).get("coupon");
    if (!String(code || "").trim()) {
      store.clearCoupon();
      render("Kupon temizlendi.");
      return;
    }
    const result = store.applyCoupon(code);
    render(result.message);
  });

  section.addEventListener("click", (event) => {
    const increase = event.target.closest("[data-increase]");
    const decrease = event.target.closest("[data-decrease]");
    const remove = event.target.closest("[data-remove]");
    const summary = store.getCartSummary();

    if (increase) {
      const line = summary.items.find((item) => item.lineId === increase.dataset.increase);
      if (line) store.updateCartQuantity(line.lineId, line.qty + 1);
      render();
    }
    if (decrease) {
      const line = summary.items.find((item) => item.lineId === decrease.dataset.decrease);
      if (line) store.updateCartQuantity(line.lineId, line.qty - 1);
      render();
    }
    if (remove) {
      store.removeFromCart(remove.dataset.remove);
      render();
    }
  });

  return section;
}
