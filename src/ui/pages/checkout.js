import { formatTRY } from "../../utils/money";
import { createModal } from "../../utils/modal";
import { confirmPayment, createPaymentSession } from "../../payments/adapter";

const requiredFields = ["fullName", "phone", "address", "city", "district", "email"];

function isPhoneValid(phone) {
  return /^(\+?90)?\d{10}$/.test(phone.replace(/\s/g, ""));
}

export function renderCheckoutPage({ store }) {
  const section = document.createElement("section");
  const summary = store.getCartSummary();
  const state = store.getState();

  if (!summary.items.length) {
    section.innerHTML = `
      <div class="mx-auto max-w-5xl px-4 py-20 text-center space-y-4">
        <h1 class="text-3xl font-bold">Checkout</h1>
        <p class="text-text-muted">Ödeme adımına geçmek için sepetinizde ürün olmalı.</p>
        <a href="#/cart" class="inline-flex rounded-xl border border-stroke px-4 py-2 hover:border-accent-bronze">Sepete Dön</a>
      </div>
    `;
    return section;
  }

  section.innerHTML = `
    <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-[1.45fr_1fr]">
        <section class="space-y-5 rounded-2xl border border-stroke bg-surface-900 p-5 shadow-card">
          <h1 class="text-2xl font-bold">Sipariş Bilgileri</h1>
          <form data-checkout-form class="grid gap-5">
            <fieldset class="space-y-3 rounded-xl border border-stroke bg-bg-900/70 p-4">
              <legend class="px-1 text-sm font-semibold text-accent-gold">Teslimat</legend>
              <div class="grid gap-4 sm:grid-cols-2">
                <label class="text-sm sm:col-span-2">
                  <span class="mb-1 block text-text-muted">Ad Soyad *</span>
                  <input name="fullName" required class="w-full rounded-xl border border-stroke bg-bg-900 px-3 py-2 outline-none focus:border-accent-gold" />
                </label>
                <label class="text-sm">
                  <span class="mb-1 block text-text-muted">Il *</span>
                  <input name="city" required class="w-full rounded-xl border border-stroke bg-bg-900 px-3 py-2 outline-none focus:border-accent-gold" />
                </label>
                <label class="text-sm">
                  <span class="mb-1 block text-text-muted">İlçe *</span>
                  <input name="district" required class="w-full rounded-xl border border-stroke bg-bg-900 px-3 py-2 outline-none focus:border-accent-gold" />
                </label>
                <label class="text-sm sm:col-span-2">
                  <span class="mb-1 block text-text-muted">Adres *</span>
                  <textarea name="address" required rows="3" class="w-full rounded-xl border border-stroke bg-bg-900 px-3 py-2 outline-none focus:border-accent-gold"></textarea>
                </label>
              </div>
            </fieldset>

            <fieldset class="space-y-3 rounded-xl border border-stroke bg-bg-900/70 p-4">
              <legend class="px-1 text-sm font-semibold text-accent-gold">İletişim</legend>
              <div class="grid gap-4 sm:grid-cols-2">
                <label class="text-sm">
                  <span class="mb-1 block text-text-muted">Telefon *</span>
                  <input name="phone" required placeholder="5XXXXXXXXX" class="w-full rounded-xl border border-stroke bg-bg-900 px-3 py-2 outline-none focus:border-accent-gold" />
                </label>
                <label class="text-sm">
                  <span class="mb-1 block text-text-muted">E-posta *</span>
                  <input name="email" type="email" required class="w-full rounded-xl border border-stroke bg-bg-900 px-3 py-2 outline-none focus:border-accent-gold" />
                </label>
                <label class="text-sm sm:col-span-2">
                  <span class="mb-1 block text-text-muted">Sipariş Notu</span>
                  <textarea name="note" rows="2" class="w-full rounded-xl border border-stroke bg-bg-900 px-3 py-2 outline-none focus:border-accent-gold"></textarea>
                </label>
              </div>
            </fieldset>

            <p data-form-error class="hidden rounded-xl border border-danger/60 bg-danger/10 px-3 py-2 text-sm text-danger-soft"></p>
            <button class="rounded-xl border border-accent-bronze bg-accent-bronze/15 px-4 py-3 font-semibold transition hover:-translate-y-0.5 hover:shadow-glow">Siparişi Onayla</button>
          </form>
        </section>
        <aside class="h-fit space-y-4 rounded-2xl border border-stroke bg-surface-900 p-5 shadow-card">
          <h2 class="text-xl font-semibold">Sipariş Özeti</h2>
          <div class="space-y-3 text-sm max-h-64 overflow-auto pr-1">
            ${summary.items
              .map(
                (line) => `
              <div class="flex items-center justify-between gap-4 border-b border-stroke pb-2">
                <div class="min-w-0">
                  <p class="truncate">${line.product.name}</p>
                  <p class="text-xs text-text-muted">${line.qty} adet - Beden: ${line.selectedSize || "STD"}</p>
                </div>
                <p>${formatTRY(line.lineTotal)}</p>
              </div>
            `,
              )
              .join("")}
          </div>
          <div class="space-y-2 border-t border-stroke pt-3 text-sm">
            <div class="flex items-center justify-between text-text-muted">
              <span>Ara Toplam</span>
              <span>${formatTRY(summary.subtotal)}</span>
            </div>
            <div class="flex items-center justify-between text-text-muted">
              <span>İndirim ${state.coupon ? `(${state.coupon.code})` : ""}</span>
              <span>-${formatTRY(summary.discountValue)}</span>
            </div>
            <div class="flex items-center justify-between text-text-muted">
              <span>Kargo</span>
              <span>Sonraki adimda hesaplanacak</span>
            </div>
            <div class="flex items-center justify-between border-t border-stroke pt-2 font-semibold">
              <span>Toplam</span>
              <strong class="text-accent-gold">${formatTRY(summary.total)}</strong>
            </div>
          </div>
          <p class="text-xs ${summary.hasFreeShipping ? "text-accent-gold" : "text-text-muted"}">
            ${
              summary.hasFreeShipping
                ? "?cretsiz kargo aktif."
                : `${formatTRY(summary.shippingRemaining)} daha ekleyerek ?cretsiz kargo kazanabilirsiniz.`
            }
          </p>
        </aside>
      </div>
    </div>
  `;

  const form = section.querySelector("[data-checkout-form]");
  const errorBox = section.querySelector("[data-form-error]");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = Object.fromEntries(new FormData(form).entries());
    const missing = requiredFields.find((field) => !String(formData[field] || "").trim());

    if (missing) {
      errorBox.textContent = "Lütfen zorunlu alanları doldurun.";
      errorBox.classList.remove("hidden");
      return;
    }
    if (!isPhoneValid(formData.phone)) {
      errorBox.textContent = "Telefon formatı geçersiz. 5XXXXXXXXX biçiminde girin.";
      errorBox.classList.remove("hidden");
      return;
    }

    errorBox.classList.add("hidden");
    const draftOrder = {
      customer: formData,
      items: summary.items,
      totals: {
        subtotal: summary.subtotal,
        discountValue: summary.discountValue,
        total: summary.total,
      },
    };

    const session = await createPaymentSession(draftOrder);
    const paymentResult = await confirmPayment(session);
    if (!paymentResult.ok) {
      errorBox.textContent = "Ödeme doğrulanamadı. Lütfen tekrar deneyin.";
      errorBox.classList.remove("hidden");
      return;
    }

    const { order, saved, error } = store.placeOrder(formData);
    if (!order) {
      errorBox.textContent = error || "Sipariş oluşturulamadı. Lütfen tekrar deneyin.";
      errorBox.classList.remove("hidden");
      return;
    }
    const modal = createModal({
      title: "Sipariş Alindi",
      body: `
        <div class="space-y-5">
          <div class="flex items-start gap-4">
            <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/15 sm:h-16 sm:w-16">
              <svg viewBox="0 0 24 24" class="h-6 w-6 text-emerald-300 sm:h-8 sm:w-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m5 13 4 4L19 7"></path>
              </svg>
            </div>
            <div class="space-y-1">
              <h3 class="text-xl font-semibold">Sipariş Alindi</h3>
              <p class="text-sm text-text-muted">Teşekkürler. Siparişiniz başarıyla oluşturuldu, hazırlama sürecine alındı.</p>
            </div>
          </div>
          <div class="rounded-xl border border-stroke bg-bg-900/80 p-3">
            <p class="text-xs uppercase tracking-[0.18em] text-text-muted">Sipariş No</p>
            <div class="mt-2 flex items-center justify-between gap-3">
              <code data-order-code class="font-mono text-sm text-accent-gold">${order.id}</code>
              <button type="button" data-copy-order class="rounded-lg border border-stroke px-3 py-1.5 text-xs text-text-muted transition hover:border-stroke-soft hover:text-text-primary">Kopyala</button>
            </div>
          </div>
          ${
            saved
              ? '<p class="text-xs text-text-muted">Siparişiniz hesabınıza kaydedildi. Takip için Hesabım > Siparişlerim bölümünü kullanabilirsiniz.</p>'
              : '<a href="#/account?auth=login" data-go-auth class="inline-flex text-xs text-accent-gold hover:text-accent-bronze">Siparişi takip etmek için giriş yapın veya kayıt olun</a>'
          }
          <div class="flex justify-end">
            <button type="button" data-go-home class="inline-flex rounded-xl border border-accent-bronze bg-accent-bronze/10 px-4 py-2 text-sm font-semibold transition hover:bg-accent-bronze/20 hover:shadow-glow">Anasayfaya don</button>
          </div>
        </div>
      `,
    });

    const goHomeButton = modal.element.querySelector("[data-go-home]");
    const copyButton = modal.element.querySelector("[data-copy-order]");
    const goAuthButton = modal.element.querySelector("[data-go-auth]");
    const orderCode = modal.element.querySelector("[data-order-code]");

    goHomeButton?.addEventListener("click", () => {
      modal.close();
      window.setTimeout(() => {
        window.location.hash = "#/";
      }, 10);
    });

    goAuthButton?.addEventListener("click", () => {
      modal.close();
      window.setTimeout(() => {
        window.location.hash = "#/account?auth=login";
      }, 10);
    });

    copyButton?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(order.id);
        copyButton.textContent = "Kopyalandi";
        window.setTimeout(() => {
          copyButton.textContent = "Kopyala";
        }, 1200);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(orderCode);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
    });
  });

  return section;
}



