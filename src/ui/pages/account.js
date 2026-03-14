
import { createModal } from "../../utils/modal";
import { formatTRY } from "../../utils/money";
import { loadJSON, saveJSON } from "../../utils/storage";

const TICKETS_KEY = "data:tickets:v2";
const ADDRESSES_KEY = "data:addresses:v2";
const PAYMENT_METHODS_KEY = "data:paymentMethods:v2";
const PROFILES_KEY = "data:profiles:v2";
const RESEND_COOLDOWN_MS = 30_000;

const tabs = [
  { key: "profile", label: "Profil" },
  { key: "orders", label: "Siparişler" },
  { key: "tickets", label: "Destek Talepleri" },
  { key: "addresses", label: "Adresler" },
  { key: "payments", label: "Ödeme Yöntemleri" },
  { key: "security", label: "Guvenlik" },
  { key: "logout", label: "Çıkış Yap" },
];

function generateId(prefix) {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
}

function sidebarButton(tab, active) {
  return `
    <button
      type="button"
      data-account-tab="${tab.key}"
      class="w-full rounded-xl border px-3 py-2 text-left text-sm transition ${
        active
          ? "border-accent-bronze bg-accent-bronze/15 text-text-primary shadow-glow"
          : "border-stroke bg-bg-900/70 text-text-muted hover:border-stroke-soft hover:text-text-primary"
      }"
    >
      ${tab.label}
    </button>
  `;
}

function statusClass(status) {
  if (status === "Teslim Edildi") return "text-[#71d091]";
  if (status === "Kargoda") return "text-accent-gold";
  return "text-[#d8a868]";
}

function readScopedList(key, userId) {
  if (!userId) return [];
  return loadJSON(key, []).filter((item) => item.userId === userId);
}

function writeList(key, list) {
  saveJSON(key, list);
}

function upsertProfile(userId, payload = {}) {
  const rows = loadJSON(PROFILES_KEY, []);
  const next = rows.filter((row) => row.userId !== userId);
  next.push({
    userId,
    phone: String(payload.phone || "").trim(),
    avatar: String(payload.avatar || "").trim(),
  });
  saveJSON(PROFILES_KEY, next);
}

function getProfile(userId) {
  if (!userId) return { phone: "", avatar: "" };
  const rows = loadJSON(PROFILES_KEY, []);
  const profile = rows.find((row) => row.userId === userId);
  return {
    phone: profile?.phone || "",
    avatar: profile?.avatar || "",
  };
}

function initialsFromName(nameOrEmail) {
  return String(nameOrEmail || "M")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("") || "M";
}

function authCard({ mode, notice }) {
  return `
    <section class="rounded-2xl border border-stroke bg-surface-900 p-5 shadow-card space-y-5">
      <div>
        <p class="text-xs uppercase tracking-[0.2em] text-accent-gold">Misafir Modu</p>
        <h1 class="mt-1 text-2xl font-bold">Hesabım</h1>
        <p class="mt-1 text-sm text-text-muted">Devam etmek için giriş yapın veya kayıt olun.</p>
      </div>
      <div class="inline-flex rounded-xl border border-stroke bg-bg-900/60 p-1">
        <button data-auth-mode="login" class="rounded-lg px-4 py-2 text-sm ${mode === "login" ? "bg-accent-bronze/20 text-text-primary" : "text-text-muted"}">Giriş Yap</button>
        <button data-auth-mode="register" class="rounded-lg px-4 py-2 text-sm ${mode === "register" ? "bg-accent-bronze/20 text-text-primary" : "text-text-muted"}">Kayıt Ol</button>
      </div>
      ${
        mode === "login"
          ? `
            <form data-auth-login class="grid gap-3 max-w-md">
              <input name="email" type="email" required placeholder="E-posta" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
              <input name="password" type="password" required placeholder="Şifre" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
              <button class="rounded-xl border border-accent-bronze bg-accent-bronze/15 px-4 py-2 text-sm font-semibold transition hover:shadow-glow">Devam</button>
            </form>
          `
          : `
            <form data-auth-register class="grid gap-3 max-w-md">
              <input name="name" required placeholder="Ad Soyad" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
              <input name="email" type="email" required placeholder="E-posta" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
              <input name="password" type="password" required placeholder="Şifre (min 6 karakter)" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
              <button class="rounded-xl border border-accent-bronze bg-accent-bronze/15 px-4 py-2 text-sm font-semibold transition hover:shadow-glow">Devam</button>
            </form>
          `
      }
      ${notice ? `<p class="text-sm ${notice.type === "error" ? "text-danger-soft" : "text-accent-gold"}">${notice.text}</p>` : ""}
    </section>
  `;
}

function otpResumeCard({ auth, notice }) {
  return `
    <section class="rounded-2xl border border-stroke bg-surface-900 p-5 shadow-card space-y-5">
      <div>
        <p class="text-xs uppercase tracking-[0.2em] text-accent-gold">Doğrulama Bekliyor</p>
        <h1 class="mt-1 text-2xl font-bold">Kod Ekranına Dön</h1>
        <p class="mt-1 text-sm text-text-muted"><strong>${auth.pendingEmail}</strong> için bekleyen OTP doğrulama var.</p>
      </div>
      <div class="flex flex-wrap gap-3">
        <button type="button" data-otp-continue class="rounded-xl border border-accent-bronze bg-accent-bronze/15 px-4 py-2 text-sm font-semibold transition hover:shadow-glow">Kod Ekranına Devam Et</button>
        <button type="button" data-otp-restart class="rounded-xl border border-stroke px-4 py-2 text-sm text-text-muted transition hover:border-stroke-soft hover:text-text-primary">Bastan Basla</button>
      </div>
      ${notice ? `<p class="text-sm ${notice.type === "error" ? "text-danger-soft" : "text-accent-gold"}">${notice.text}</p>` : ""}
    </section>
  `;
}

function otpCard({ auth, otpHint, cooldownMs, notice }) {
  const seconds = Math.max(0, Math.ceil(cooldownMs / 1000));
  return `
    <section class="rounded-2xl border border-stroke bg-surface-900 p-5 shadow-card space-y-5">
      <div>
        <p class="text-xs uppercase tracking-[0.2em] text-accent-gold">Doğrulama</p>
        <h1 class="mt-1 text-2xl font-bold">Doğrulama Kodu</h1>
        <p class="mt-1 text-sm text-text-muted"><strong>${auth.pendingEmail}</strong> adresine 6 haneli kod gönderildi.</p>
      </div>
      <form data-auth-otp class="grid gap-3 max-w-md">
        <input name="code" inputmode="numeric" maxlength="6" required placeholder="------" class="rounded-xl border border-stroke bg-bg-900 px-4 py-3 text-center font-mono text-xl tracking-[0.45em] outline-none focus:border-accent-gold" />
        <button class="rounded-xl border border-accent-bronze bg-accent-bronze/15 px-4 py-2 text-sm font-semibold transition hover:shadow-glow">Kodu Doğrula</button>
      </form>
      <div class="flex flex-wrap items-center gap-3 text-sm">
        <button type="button" data-otp-resend ${seconds > 0 ? "disabled" : ""} class="rounded-lg border border-stroke px-3 py-1.5 text-text-muted transition enabled:hover:border-stroke-soft enabled:hover:text-text-primary disabled:opacity-45">${seconds > 0 ? `Kodu tekrar gönder (${seconds}s)` : "Kodu tekrar gönder"}</button>
        <button type="button" data-otp-change-email class="rounded-lg border border-stroke px-3 py-1.5 text-text-muted transition hover:border-stroke-soft hover:text-text-primary">E-posta degistir</button>
      </div>
      ${otpHint ? `<p class="text-xs text-text-muted">Demo kod: <span class="font-mono text-accent-gold">${otpHint}</span></p>` : ""}
      ${notice ? `<p class="text-sm ${notice.type === "error" ? "text-danger-soft" : "text-accent-gold"}">${notice.text}</p>` : ""}
    </section>
  `;
}
function profilePanel({ user, profile }) {
  const avatar = String(profile?.avatar || "").trim();
  const initials = initialsFromName(user?.name || user?.email);
  return `
    <section class="rounded-2xl border border-stroke bg-surface-900 p-5 shadow-card">
      <h2 class="text-xl font-semibold">Profil Bilgileri</h2>
      <form data-profile-form class="mt-5 grid gap-4 sm:grid-cols-2">
        <div class="sm:col-span-2 flex flex-wrap items-center gap-4">
          <div class="relative">
            <button
              type="button"
              data-profile-avatar-trigger
              class="h-16 w-16 overflow-hidden rounded-full border border-stroke bg-bg-900/80 transition hover:border-stroke-soft"
              aria-label="Profil fotoğrafı menüsü"
            >
            ${
              avatar
                ? `<img src="${avatar}" alt="Profil fotoğrafı" class="h-full w-full object-cover" />`
                : `<span class="flex h-full w-full items-center justify-center text-sm font-semibold text-text-muted">${initials}</span>`
            }
            </button>
            <div data-profile-avatar-menu class="invisible pointer-events-none absolute left-0 top-[calc(100%+8px)] z-10 min-w-[150px] rounded-xl border border-stroke bg-surface-900 p-1.5 opacity-0 transition">
              <button type="button" data-profile-avatar-select class="flex w-full items-center rounded-lg px-2.5 py-2 text-left text-xs text-text-muted transition hover:bg-bg-900/70 hover:text-text-primary">
                Fotoğraf Seç
              </button>
              <button type="button" data-profile-avatar-remove class="flex w-full items-center rounded-lg px-2.5 py-2 text-left text-xs text-text-muted transition hover:bg-bg-900/70 hover:text-text-primary">
                Kaldır
              </button>
            </div>
            <input data-profile-avatar-input type="file" accept="image/*" class="hidden" />
          </div>
          <div class="text-xs text-text-muted">
            Profil fotoğrafını değiştirmek için yuvarlak alana tıkla.
          </div>
          <input type="hidden" name="avatarData" value="${avatar}" />
        </div>
        <label class="text-sm sm:col-span-2">
          <span class="mb-1 block text-text-muted">Ad Soyad</span>
          <input name="fullName" value="${user.name || ""}" class="w-full rounded-xl border border-stroke bg-bg-900 px-3 py-2 outline-none focus:border-accent-gold" />
        </label>
        <label class="text-sm">
          <span class="mb-1 block text-text-muted">E-posta</span>
          <input name="email" type="email" value="${user.email || ""}" class="w-full rounded-xl border border-stroke bg-bg-900 px-3 py-2 outline-none focus:border-accent-gold" />
        </label>
        <label class="text-sm">
          <span class="mb-1 block text-text-muted">Telefon</span>
          <input name="phone" value="${profile?.phone || ""}" class="w-full rounded-xl border border-stroke bg-bg-900 px-3 py-2 outline-none focus:border-accent-gold" />
        </label>
        <div class="sm:col-span-2 flex items-center gap-3">
          <button class="rounded-xl border border-accent-bronze bg-accent-bronze/15 px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-glow">Kaydet</button>
        </div>
      </form>
    </section>
  `;
}

function ordersPanel(orders) {
  return `
    <section class="rounded-2xl border border-stroke bg-surface-900 p-5 shadow-card">
      <div class="flex items-center justify-between gap-3">
        <h2 class="text-xl font-semibold">Siparişlerim</h2>
        <span class="rounded-full border border-stroke px-3 py-1 text-xs text-text-muted">${orders.length} kayıt</span>
      </div>
      <div class="mt-4 space-y-2">
        ${
          orders.length
            ? orders
                .map(
                  (order) => `
                <article class="rounded-xl border border-stroke bg-bg-900/70 p-3">
                  <div class="grid gap-2 sm:grid-cols-[1.2fr_1fr_1fr_auto] sm:items-center">
                    <div>
                      <p class="text-sm font-semibold">${order.id}</p>
                      <p class="text-xs text-text-muted">${new Date(order.createdAt).toLocaleDateString("tr-TR")}</p>
                    </div>
                    <p class="text-sm">${formatTRY(order.total || 0)}</p>
                    <p class="text-sm ${statusClass(order.status || "Hazirlaniyor")}">${order.status || "Hazirlaniyor"}</p>
                    <button data-order-detail="${order.id}" class="rounded-lg border border-stroke px-3 py-1.5 text-xs text-text-muted transition hover:border-stroke-soft hover:text-text-primary">Detay</button>
                  </div>
                </article>
              `,
                )
                .join("")
            : '<p class="rounded-xl border border-stroke bg-bg-900/70 px-3 py-4 text-sm text-text-muted">Henuz sipariş bulunmuyor.</p>'
        }
      </div>
    </section>
  `;
}

function ticketsPanel(tickets) {
  return `
    <section class="rounded-2xl border border-stroke bg-surface-900 p-5 shadow-card">
      <h2 class="text-xl font-semibold">Destek Talepleri</h2>
      <form data-ticket-form class="mt-4 grid gap-3 rounded-xl border border-stroke bg-bg-900/70 p-4">
        <p class="text-sm font-medium">Yeni Talep Olustur</p>
        <input name="subject" required placeholder="Konu" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
        <textarea name="message" required rows="3" placeholder="Mesajınızı yazın" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold"></textarea>
        <button class="rounded-xl border border-accent-bronze bg-accent-bronze/15 px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-glow">Talep Ac</button>
      </form>
      <div class="mt-4 space-y-2">
        ${
          tickets.length
            ? tickets
                .map(
                  (ticket) => `
                <article class="rounded-xl border border-stroke bg-bg-900/70 p-3">
                  <div class="grid gap-2 sm:grid-cols-[1fr_auto_auto] sm:items-center">
                    <div>
                      <p class="text-sm font-semibold">${ticket.subject}</p>
                      <p class="text-xs text-text-muted">${ticket.id} - ${new Date(ticket.createdAt).toLocaleDateString("tr-TR")}</p>
                    </div>
                    <p class="text-xs ${ticket.status === "Kapali" ? "text-text-muted" : "text-accent-gold"}">${ticket.status}</p>
                    <button data-ticket-detail="${ticket.id}" class="rounded-lg border border-stroke px-3 py-1.5 text-xs text-text-muted transition hover:border-stroke-soft hover:text-text-primary">Detay</button>
                  </div>
                </article>
              `,
                )
                .join("")
            : '<p class="rounded-xl border border-stroke bg-bg-900/70 px-3 py-4 text-sm text-text-muted">Henuz destek talebi yok.</p>'
        }
      </div>
    </section>
  `;
}

function addressesPanel(addresses) {
  return `
    <section class="rounded-2xl border border-stroke bg-surface-900 p-5 shadow-card">
      <h2 class="text-xl font-semibold">Adresler</h2>
      <form data-address-form class="mt-4 grid gap-3 rounded-xl border border-stroke bg-bg-900/70 p-4 sm:grid-cols-2">
        <input name="title" required placeholder="Adres Basligi" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
        <input name="phone" required placeholder="Telefon" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
        <input name="city" required placeholder="Il" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
        <input name="district" required placeholder="İlçe" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
        <textarea name="line1" required rows="3" placeholder="Adres satiri" class="sm:col-span-2 rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold"></textarea>
        <button class="sm:col-span-2 rounded-xl border border-accent-bronze bg-accent-bronze/15 px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-glow">Adres Ekle</button>
      </form>
      <div class="mt-4 space-y-2">
        ${
          addresses.length
            ? addresses
                .map(
                  (address) => `
                <article class="rounded-xl border border-stroke bg-bg-900/70 p-3">
                  <div class="flex items-start justify-between gap-3">
                    <div>
                      <p class="text-sm font-semibold">${address.title}${address.isDefault ? " (Varsayilan)" : ""}</p>
                      <p class="text-xs text-text-muted">${address.phone} - ${address.district}/${address.city}</p>
                      <p class="mt-1 text-sm text-text-muted">${address.line1}</p>
                    </div>
                    <button data-address-delete="${address.id}" class="rounded-lg border border-danger/50 px-3 py-1.5 text-xs text-danger-soft transition hover:bg-danger/10">Sil</button>
                  </div>
                </article>
              `,
                )
                .join("")
            : '<p class="rounded-xl border border-stroke bg-bg-900/70 px-3 py-4 text-sm text-text-muted">Kayıtlı adres yok.</p>'
        }
      </div>
    </section>
  `;
}

function paymentsPanel(methods) {
  return `
    <section class="rounded-2xl border border-stroke bg-surface-900 p-5 shadow-card">
      <h2 class="text-xl font-semibold">Ödeme Yöntemleri</h2>
      <form data-payment-form class="mt-4 grid gap-3 rounded-xl border border-stroke bg-bg-900/70 p-4 sm:grid-cols-2">
        <input name="holder" required placeholder="Kart Isim" class="sm:col-span-2 rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
        <input name="number" required placeholder="Kart No" class="sm:col-span-2 rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
        <input name="expMonth" required placeholder="AA" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
        <input name="expYear" required placeholder="YY" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
        <button class="sm:col-span-2 rounded-xl border border-accent-bronze bg-accent-bronze/15 px-4 py-2 text-sm font-semibold transition hover:shadow-glow">Kart Ekle</button>
      </form>
      <div class="mt-4 space-y-2">
        ${
          methods.length
            ? methods
                .map(
                  (method) => `
                <article class="rounded-xl border border-stroke bg-bg-900/70 px-3 py-3">
                  <div class="flex items-center justify-between gap-3">
                    <div>
                      <p class="text-sm font-semibold">${method.brand} **** ${method.last4}</p>
                      <p class="text-xs text-text-muted">${method.holder} - ${method.expMonth}/${method.expYear}</p>
                    </div>
                    <button data-payment-delete="${method.id}" class="rounded-lg border border-danger/50 px-3 py-1.5 text-xs text-danger-soft transition hover:bg-danger/10">Sil</button>
                  </div>
                </article>
              `,
                )
                .join("")
            : '<p class="rounded-xl border border-stroke bg-bg-900/70 px-3 py-4 text-sm text-text-muted">Kayıtlı ödeme yöntemi yok.</p>'
        }
      </div>
    </section>
  `;
}

function securityPanel() {
  return `
    <section class="rounded-2xl border border-stroke bg-surface-900 p-5 shadow-card">
      <h2 class="text-xl font-semibold">Guvenlik</h2>
      <form data-security-form class="mt-4 grid gap-3 rounded-xl border border-stroke bg-bg-900/70 p-4 sm:max-w-xl">
        <input type="password" name="currentPassword" required placeholder="Mevcut Şifre" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
        <input type="password" name="nextPassword" required placeholder="Yeni Şifre" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
        <input type="password" name="confirmPassword" required placeholder="Yeni Şifre tekrar" class="rounded-xl border border-stroke bg-bg-900 px-3 py-2 text-sm outline-none focus:border-accent-gold" />
        <button class="rounded-xl border border-accent-bronze bg-accent-bronze/15 px-4 py-2 text-sm font-semibold transition hover:shadow-glow">Şifreyi Güncelle</button>
      </form>
    </section>
  `;
}
export function renderAccountPage({ store, query }) {
  const section = document.createElement("section");
  section.className = "mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8";

  let authMode = query?.auth === "register" ? "register" : "login";
  let activeTab = query?.tab && tabs.some((tab) => tab.key === query.tab) ? query.tab : "profile";
  let resendAvailableAt = 0;
  let notice = null;
  let authStep = "entry";

  function setNotice(type, text) {
    notice = { type, text };
  }

  function paint() {
    const state = store.getState();
    const session = state.session;
    const user = state.user;
    const auth = state.auth || { mode: "guest" };

    if (auth.mode === "pending_otp" && auth.otpRequestedAt) {
      resendAvailableAt = Math.max(resendAvailableAt, auth.otpRequestedAt + RESEND_COOLDOWN_MS);
    }

    if (!session?.userId || !user?.id) {
      if (auth.mode === "pending_otp" && authStep === "otp") {
        section.innerHTML = otpCard({
          auth,
          otpHint: state.otpHint,
          cooldownMs: resendAvailableAt - Date.now(),
          notice,
        });
      } else if (auth.mode === "pending_otp") {
        section.innerHTML = otpResumeCard({ auth, notice });
      } else {
        section.innerHTML = authCard({ mode: authMode, notice });
      }
      bindAuthInteractions();
      return;
    }

    const orders = store.getOrdersForCurrentUser();
    const tickets = readScopedList(TICKETS_KEY, user.id);
    const addresses = readScopedList(ADDRESSES_KEY, user.id);
    const paymentMethods = readScopedList(PAYMENT_METHODS_KEY, user.id);
    const profile = getProfile(user.id);

    section.innerHTML = `
      <div class="mb-6 rounded-2xl border border-stroke bg-surface-900 p-5 shadow-card">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p class="text-xs uppercase tracking-[0.18em] text-text-muted">Müşteri Paneli</p>
            <h1 class="mt-1 text-2xl font-bold">Hesabım</h1>
            <p class="mt-1 text-sm text-text-muted">${user.name || "Müşteri"} - ${user.email}</p>
          </div>
          <button data-account-logout class="rounded-xl border border-danger/40 bg-danger/10 px-4 py-2 text-sm text-danger-soft transition hover:bg-danger/20">Çıkış Yap</button>
        </div>
      </div>
      <div class="grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside class="h-fit rounded-2xl border border-stroke bg-surface-900 p-3 shadow-card">
          <div class="space-y-2">
            ${tabs.map((tab) => sidebarButton(tab, tab.key === activeTab)).join("")}
          </div>
        </aside>
        <div data-account-content>
          ${
            activeTab === "profile"
              ? profilePanel({ user, profile })
              : activeTab === "orders"
                ? ordersPanel(orders)
                : activeTab === "tickets"
                  ? ticketsPanel(tickets)
                  : activeTab === "addresses"
                    ? addressesPanel(addresses)
                    : activeTab === "payments"
                      ? paymentsPanel(paymentMethods)
                      : activeTab === "security"
                        ? securityPanel()
                        : "<section class='rounded-2xl border border-stroke bg-surface-900 p-5 shadow-card'><p class='text-sm text-text-muted'>?k? yapiliyor...</p></section>"
          }
        </div>
      </div>
      ${notice ? `<p class="mt-5 text-sm ${notice.type === "error" ? "text-danger-soft" : "text-accent-gold"}">${notice.text}</p>` : ""}
    `;

    bindDashboardInteractions({ user, orders, tickets });
  }

  function bindAuthInteractions() {
    section.querySelectorAll("[data-auth-mode]").forEach((button) => {
      button.addEventListener("click", () => {
        authMode = button.dataset.authMode;
        notice = null;
        paint();
      });
    });

    section.querySelector("[data-otp-continue]")?.addEventListener("click", () => {
      authStep = "otp";
      notice = null;
      paint();
    });

    section.querySelector("[data-otp-restart]")?.addEventListener("click", () => {
      store.clearPendingAuth();
      authStep = "entry";
      notice = null;
      paint();
    });

    const loginForm = section.querySelector("[data-auth-login]");
    loginForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(loginForm).entries());
      const result = store.loginStart(payload);
      if (!result.ok) {
        setNotice("error", result.message);
      } else {
        resendAvailableAt = Date.now() + RESEND_COOLDOWN_MS;
        authStep = "otp";
        setNotice("success", "Kod gönderildi. Doğrulayarak devam edin.");
      }
      paint();
    });

    const registerForm = section.querySelector("[data-auth-register]");
    registerForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(registerForm).entries());
      const result = store.registerStart(payload);
      if (!result.ok) {
        setNotice("error", result.message);
      } else {
        resendAvailableAt = Date.now() + RESEND_COOLDOWN_MS;
        authStep = "otp";
        setNotice("success", "Kayıt kodu gönderildi. Doğrulayarak devam edin.");
      }
      paint();
    });

    const otpForm = section.querySelector("[data-auth-otp]");
    otpForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      const state = store.getState();
      const auth = state.auth;
      if (!auth || auth.mode !== "pending_otp") {
        setNotice("error", "Bekleyen doğrulama bulunamadı.");
        authStep = "entry";
        paint();
        return;
      }

      const code = String(new FormData(otpForm).get("code") || "").trim();
      const result =
        auth.pendingType === "register"
          ? store.registerComplete({ email: auth.pendingEmail, code })
          : store.loginComplete({ email: auth.pendingEmail, code });

      if (!result.ok) {
        setNotice("error", result.message);
      } else {
        setNotice("success", "Doğrulama başarılı, oturum açıldı.");
        activeTab = "profile";
      }
      paint();
    });

    section.querySelector("[data-otp-resend]")?.addEventListener("click", () => {
      const remain = resendAvailableAt - Date.now();
      if (remain > 0) {
        setNotice("error", `Yeniden göndermek için ${Math.ceil(remain / 1000)} sn bekleyin.`);
        paint();
        return;
      }
      const result = store.resendOtp();
      if (!result.ok) {
        setNotice("error", result.message);
      } else {
        resendAvailableAt = Date.now() + RESEND_COOLDOWN_MS;
        setNotice("success", "Kod tekrar gönderildi.");
      }
      paint();
    });

    section.querySelector("[data-otp-change-email]")?.addEventListener("click", () => {
      const pendingType = store.getState().auth?.pendingType;
      store.clearPendingAuth();
      authMode = pendingType === "register" ? "register" : "login";
      authStep = "entry";
      notice = null;
      paint();
    });
  }

  function bindDashboardInteractions({ user, orders, tickets }) {
    section.querySelector("[data-account-logout]")?.addEventListener("click", () => {
      const shouldLogout = window.confirm("\u00C7\u0131k\u0131\u015F yapmak istedi\u011Finize emin misiniz?");
      if (!shouldLogout) return;
      store.logoutUser();
      authMode = "login";
      activeTab = "profile";
      authStep = "entry";
      setNotice("success", "Çıkış yapıldı.");
      paint();
    });

    section.querySelectorAll("[data-account-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        const key = button.dataset.accountTab;
        if (key === "logout") {
          const shouldLogout = window.confirm("\u00C7\u0131k\u0131\u015F yapmak istedi\u011Finize emin misiniz?");
          if (!shouldLogout) return;
          store.logoutUser();
          authMode = "login";
          activeTab = "profile";
          authStep = "entry";
          setNotice("success", "Çıkış yapıldı.");
          paint();
          return;
        }
        activeTab = key;
        notice = null;
        paint();
      });
    });

    const profileForm = section.querySelector("[data-profile-form]");
    const avatarTrigger = section.querySelector("[data-profile-avatar-trigger]");
    const avatarMenu = section.querySelector("[data-profile-avatar-menu]");
    const avatarSelect = section.querySelector("[data-profile-avatar-select]");
    const avatarRemove = section.querySelector("[data-profile-avatar-remove]");
    const avatarInput = section.querySelector("[data-profile-avatar-input]");

    function setAvatarMenuOpen(open) {
      if (!avatarMenu) return;
      avatarMenu.classList.toggle("invisible", !open);
      avatarMenu.classList.toggle("pointer-events-none", !open);
      avatarMenu.classList.toggle("opacity-0", !open);
    }

    avatarTrigger?.addEventListener("click", () => {
      const isOpen = avatarMenu && !avatarMenu.classList.contains("invisible");
      setAvatarMenuOpen(!isOpen);
    });

    avatarSelect?.addEventListener("click", () => {
      setAvatarMenuOpen(false);
      avatarInput?.click();
    });

    avatarInput?.addEventListener("change", () => {
      const file = avatarInput.files?.[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        setNotice("error", "Lütfen geçerli bir görsel seçin.");
        paint();
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        setNotice("error", "Profil fotoğrafı en fazla 2MB olabilir.");
        paint();
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const hidden = section.querySelector('input[name="avatarData"]');
        if (hidden) hidden.value = String(reader.result || "");
        setNotice("success", "Profil fotoğrafı hazır, kaydetmeyi unutmayın.");
        paint();
      };
      reader.onerror = () => {
        setNotice("error", "Fotoğraf okunamadı, tekrar deneyin.");
        paint();
      };
      reader.readAsDataURL(file);
    });

    avatarRemove?.addEventListener("click", () => {
      setAvatarMenuOpen(false);
      const hidden = section.querySelector('input[name="avatarData"]');
      if (hidden) hidden.value = "";
      setNotice("success", "Profil fotoğrafı kaldırıldı. Kaydet ile onaylayın.");
      paint();
    });

    section.addEventListener("click", (event) => {
      if (!avatarMenu || !avatarTrigger) return;
      const target = event.target;
      if (avatarMenu.contains(target) || avatarTrigger.contains(target)) return;
      setAvatarMenuOpen(false);
    });

    profileForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      const values = Object.fromEntries(new FormData(profileForm).entries());
      const result = store.updateUserProfile({
        fullName: values.fullName,
        email: values.email,
      });
      if (!result.ok) {
        setNotice("error", result.message);
      } else {
        upsertProfile(user.id, {
          phone: values.phone,
          avatar: values.avatarData,
        });
        setNotice("success", "Profil güncellendi.");
      }
      paint();
    });

    section.querySelectorAll("[data-order-detail]").forEach((button) => {
      button.addEventListener("click", () => {
        const order = orders.find((item) => item.id === button.dataset.orderDetail);
        if (!order) return;
        createModal({
          title: `Sipariş Detayı - ${order.id}`,
          body: `
            <div class="space-y-3 text-sm">
              <p class="text-text-muted">Durum: <span class="${statusClass(order.status || "Hazirlaniyor")}">${order.status || "Hazirlaniyor"}</span></p>
              <div class="space-y-2 rounded-xl border border-stroke bg-bg-900/70 p-3">
                ${(order.items || [])
                  .map(
                    (item) => `
                  <div class="flex items-center justify-between gap-3">
                    <div>
                      <p>${item.name}</p>
                      <p class="text-xs text-text-muted">${item.qty} adet - Beden: ${item.selectedSize || "STD"}</p>
                    </div>
                    <p>${formatTRY(item.lineTotal || 0)}</p>
                  </div>
                `,
                  )
                  .join("")}
              </div>
              <div class="rounded-xl border border-stroke bg-bg-900/70 p-3 text-xs text-text-muted">
                Teslimat: ${order.addressSnapshot?.line1 || "-"}, ${order.addressSnapshot?.district || "-"} / ${order.addressSnapshot?.city || "-"}
              </div>
            </div>
          `,
        });
      });
    });

    const ticketForm = section.querySelector("[data-ticket-form]");
    ticketForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      const values = Object.fromEntries(new FormData(ticketForm).entries());
      const all = loadJSON(TICKETS_KEY, []);
      all.unshift({
        id: generateId("TCK"),
        userId: user.id,
        createdAt: new Date().toISOString(),
        subject: String(values.subject || "").trim(),
        status: "Acik",
        messages: [
          { from: "Müşteri", text: String(values.message || "").trim(), at: new Date().toISOString() },
          { from: "Destek", text: "Talebiniz alındı. Dönüş yapılacak.", at: new Date().toISOString() },
        ],
      });
      writeList(TICKETS_KEY, all);
      setNotice("success", "Talep oluşturuldu.");
      activeTab = "tickets";
      paint();
    });

    section.querySelectorAll("[data-ticket-detail]").forEach((button) => {
      button.addEventListener("click", () => {
        const ticket = tickets.find((item) => item.id === button.dataset.ticketDetail);
        if (!ticket) return;
        createModal({
          title: `Talep ${ticket.id}`,
          body: `
            <div class="space-y-3 text-sm">
              <p><strong>Konu:</strong> ${ticket.subject}</p>
              <p class="text-xs ${ticket.status === "Kapali" ? "text-text-muted" : "text-accent-gold"}">Durum: ${ticket.status}</p>
              <div class="space-y-2 rounded-xl border border-stroke bg-bg-900/70 p-3">
                ${(ticket.messages || [])
                  .map(
                    (message) => `
                  <article class="rounded-lg border border-stroke bg-bg-900 p-2">
                    <p class="text-xs uppercase tracking-[0.14em] text-text-muted">${message.from}</p>
                    <p class="mt-1">${message.text}</p>
                    <p class="mt-1 text-[11px] text-text-muted">${new Date(message.at).toLocaleString("tr-TR")}</p>
                  </article>
                `,
                  )
                  .join("")}
              </div>
            </div>
          `,
        });
      });
    });

    const addressForm = section.querySelector("[data-address-form]");
    addressForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      const values = Object.fromEntries(new FormData(addressForm).entries());
      const all = loadJSON(ADDRESSES_KEY, []);
      const existingForUser = all.filter((entry) => entry.userId === user.id);
      all.unshift({
        id: generateId("ADR"),
        userId: user.id,
        title: String(values.title || "").trim(),
        line1: String(values.line1 || "").trim(),
        city: String(values.city || "").trim(),
        district: String(values.district || "").trim(),
        phone: String(values.phone || "").trim(),
        isDefault: existingForUser.length === 0,
      });
      writeList(ADDRESSES_KEY, all);
      setNotice("success", "Adres eklendi.");
      activeTab = "addresses";
      paint();
    });

    section.querySelectorAll("[data-address-delete]").forEach((button) => {
      button.addEventListener("click", () => {
        const all = loadJSON(ADDRESSES_KEY, []);
        writeList(
          ADDRESSES_KEY,
          all.filter((entry) => entry.id !== button.dataset.addressDelete),
        );
        setNotice("success", "Adres silindi.");
        paint();
      });
    });

    const paymentForm = section.querySelector("[data-payment-form]");
    paymentForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      const values = Object.fromEntries(new FormData(paymentForm).entries());
      const number = String(values.number || "").replace(/\s/g, "");
      const all = loadJSON(PAYMENT_METHODS_KEY, []);
      all.unshift({
        id: generateId("PMT"),
        userId: user.id,
        holder: String(values.holder || "").trim(),
        last4: number.slice(-4) || "0000",
        expMonth: String(values.expMonth || "").trim(),
        expYear: String(values.expYear || "").trim(),
        brand: /^4/.test(number) ? "VISA" : /^5/.test(number) ? "Mastercard" : "Kart",
      });
      writeList(PAYMENT_METHODS_KEY, all);
      setNotice("success", "Ödeme yöntemi eklendi.");
      activeTab = "payments";
      paint();
    });

    section.querySelectorAll("[data-payment-delete]").forEach((button) => {
      button.addEventListener("click", () => {
        const all = loadJSON(PAYMENT_METHODS_KEY, []);
        writeList(
          PAYMENT_METHODS_KEY,
          all.filter((entry) => entry.id !== button.dataset.paymentDelete),
        );
        setNotice("success", "Ödeme yöntemi silindi.");
        paint();
      });
    });

    const securityForm = section.querySelector("[data-security-form]");
    securityForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      const values = Object.fromEntries(new FormData(securityForm).entries());
      if (String(values.nextPassword || "").length < 6) {
        setNotice("error", "Yeni şifre en az 6 karakter olmalı.");
        paint();
        return;
      }
      if (values.nextPassword !== values.confirmPassword) {
        setNotice("error", "Şifre tekrarı eşleşmiyor.");
        paint();
        return;
      }
      setNotice("success", "Şifre güncellendi (mock).");
      paint();
    });
  }

  paint();
  return section;
}

