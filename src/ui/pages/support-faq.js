export function renderSupportFaqPage() {
  const section = document.createElement("section");
  section.innerHTML = `
    <div class="site-container py-10 sm:py-12">
      <div class="space-y-6 rounded-2xl border border-stroke bg-surface-900/85 p-5 sm:p-6">
        <div class="space-y-2">
          <p class="text-xs uppercase tracking-[0.2em] text-accent-gold">Destek</p>
          <h1 class="text-3xl">Sıkça Sorulan Sorular</h1>
          <p class="max-w-3xl text-sm text-text-muted">Sipariş, ödeme, teslimat ve ürün süreçleriyle ilgili en çok sorulan konular.</p>
        </div>

        <div class="grid gap-3">
          <article class="rounded-xl border border-stroke bg-bg-900/60 p-4">
            <h2 class="text-base font-semibold">Siparişim ne zaman kargoya verilir?</h2>
            <p class="mt-2 text-sm text-text-muted">Siparişleriniz doğrulama sonrası genellikle 1-2 iş günü içinde hazırlanır ve kargoya teslim edilir.</p>
          </article>
          <article class="rounded-xl border border-stroke bg-bg-900/60 p-4">
            <h2 class="text-base font-semibold">Beden değişimi yapabilir miyim?</h2>
            <p class="mt-2 text-sm text-text-muted">Evet. Ürün kullanılmamış ve etiketi çıkarılmamışsa değişim talebi oluşturabilirsiniz.</p>
          </article>
          <article class="rounded-xl border border-stroke bg-bg-900/60 p-4">
            <h2 class="text-base font-semibold">Hangi ödeme yöntemleri mevcut?</h2>
            <p class="mt-2 text-sm text-text-muted">Kart ile güvenli ödeme akışı kullanılmaktadır. Ödeme adımı checkout ekranında tamamlanır.</p>
          </article>
          <article class="rounded-xl border border-stroke bg-bg-900/60 p-4">
            <h2 class="text-base font-semibold">Siparişimi nasıl takip ederim?</h2>
            <p class="mt-2 text-sm text-text-muted">Hesabınızdan Siparişlerim bölümünü kullanabilir veya destek ekibimizden durum bilgisi talep edebilirsiniz.</p>
          </article>
        </div>
      </div>
    </div>
  `;
  return section;
}
