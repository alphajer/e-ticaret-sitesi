export function renderSupportKvkkPage() {
  const section = document.createElement("section");
  section.innerHTML = `
    <div class="site-container py-10 sm:py-12">
      <div class="space-y-6 rounded-2xl border border-stroke bg-surface-900/85 p-5 sm:p-6">
        <div class="space-y-2">
          <p class="text-xs uppercase tracking-[0.2em] text-accent-gold">Destek</p>
          <h1 class="text-3xl">KVKK Bilgilendirmesi</h1>
          <p class="max-w-3xl text-sm text-text-muted">Kişisel verilerinizin işlenmesi, saklanması ve haklarınız hakkında temel bilgilendirme metni.</p>
        </div>

        <article class="space-y-3 rounded-xl border border-stroke bg-bg-900/60 p-4 text-sm text-text-muted">
          <p>Kişisel verileriniz, sipariş süreçlerinin yürütülmesi, müşteri deneyiminin geliştirilmesi ve yasal yükümlülüklerin yerine getirilmesi amacıyla işlenir.</p>
          <p>Toplanan veriler yalnızca gerekli operasyonel ve hukuki ihtiyaçlar kapsamında saklanır; yetkisiz erişime karşı teknik ve idari tedbirler uygulanır.</p>
          <p>KVKK kapsamında; verilerinize erişme, düzeltme, silme ve işlemeyi sınırlandırma haklarına sahipsiniz. Taleplerinizi destek kanallarımız üzerinden iletebilirsiniz.</p>
        </article>

        <div class="rounded-xl border border-stroke bg-bg-900/60 p-4 text-sm text-text-muted">
          <p class="font-semibold text-text-primary">Başvuru Kanalı</p>
          <p class="mt-1">Hesabım &gt; Destek Talepleri üzerinden talep açabilir veya iletişim kanallarımız üzerinden başvuru yapabilirsiniz.</p>
        </div>
      </div>
    </div>
  `;
  return section;
}
