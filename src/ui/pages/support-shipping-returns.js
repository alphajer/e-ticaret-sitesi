export function renderSupportShippingReturnsPage() {
  const section = document.createElement("section");
  section.innerHTML = `
    <div class="site-container py-10 sm:py-12">
      <div class="space-y-6 rounded-2xl border border-stroke bg-surface-900/85 p-5 sm:p-6">
        <div class="space-y-2">
          <p class="text-xs uppercase tracking-[0.2em] text-accent-gold">Destek</p>
          <h1 class="text-3xl">Kargo ve İade</h1>
          <p class="max-w-3xl text-sm text-text-muted">Teslimat süresi, iade koşulları ve değişim süreçlerinin özet bilgileri.</p>
        </div>

        <div class="grid gap-3 sm:grid-cols-2">
          <article class="rounded-xl border border-stroke bg-bg-900/60 p-4">
            <h2 class="text-base font-semibold">Kargo Süreci</h2>
            <p class="mt-2 text-sm text-text-muted">Siparişleriniz hazırlık sonrası kargo firmasına teslim edilir. Teslimat süresi bölgeye göre değişebilir.</p>
          </article>
          <article class="rounded-xl border border-stroke bg-bg-900/60 p-4">
            <h2 class="text-base font-semibold">Teslimat Takibi</h2>
            <p class="mt-2 text-sm text-text-muted">Kargo kodunuz oluşturulduğunda sipariş durumundan ve ilgili bildirim ekranlarından takip edebilirsiniz.</p>
          </article>
          <article class="rounded-xl border border-stroke bg-bg-900/60 p-4">
            <h2 class="text-base font-semibold">İade Koşulları</h2>
            <p class="mt-2 text-sm text-text-muted">Ürün hasarsız, kullanılmamış ve tekrar satılabilir durumda olmalıdır. İade talebi destek üzerinden başlatılır.</p>
          </article>
          <article class="rounded-xl border border-stroke bg-bg-900/60 p-4">
            <h2 class="text-base font-semibold">Değişim Süreci</h2>
            <p class="mt-2 text-sm text-text-muted">Beden/ürün değişim taleplerinde stok durumuna göre hızlı yönlendirme yapılır.</p>
          </article>
        </div>
      </div>
    </div>
  `;
  return section;
}
