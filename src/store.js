import { models } from "./data/models";
import { products } from "./data/products";
import {
  clearPendingAuth,
  getAuthSnapshot,
  getCurrentUser,
  getOtpHint,
  getPendingAuth,
  getSession,
  loginComplete,
  loginStart,
  logout,
  registerComplete,
  registerStart,
  resendOtp,
  updateCurrentUserProfile,
} from "./utils/auth";
import {
  keyForCart,
  keyForOrders,
  loadJSON,
  removeKey,
  saveJSON,
} from "./utils/storage";

const LEGACY_CART_KEY = "cart:v1";
const LEGACY_COUPON_KEY = "coupon:v1";
const LEGACY_ORDERS_KEY = "data:orders:v2";
const GUEST_CART_KEY = "kage_guest_cart_session_v1";
const GUEST_COUPON_KEY = "kage_guest_coupon_session_v1";
const FREE_SHIPPING_THRESHOLD = 1500;

function keyForCoupon(userId) {
  return `kage_coupon_${String(userId || "").trim()}`;
}

function createLineId(productId, selectedSize) {
  return `${productId}:${selectedSize || "STD"}`;
}

function couponPercent(code) {
  if (String(code || "").toUpperCase() === "WARRIOR10") return 10;
  return 0;
}

function normalizeCart(rawCart) {
  if (!Array.isArray(rawCart)) return [];
  return rawCart
    .map((line) => {
      if (!line?.productId) return null;
      const size = line.selectedSize || line.size || "STD";
      return {
        lineId: line.lineId || createLineId(line.productId, size),
        productId: line.productId,
        qty: Math.max(1, Number(line.qty || line.quantity || 1)),
        selectedSize: size,
      };
    })
    .filter(Boolean);
}

function sortOrdersByDate(orders) {
  return [...orders].sort(
    (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime(),
  );
}

function mergeOrdersById(existingOrders, incomingOrders) {
  const orderMap = new Map();
  [...existingOrders, ...incomingOrders]
    .filter((order) => order && order.id)
    .forEach((order) => {
      if (!orderMap.has(order.id)) {
        orderMap.set(order.id, order);
      }
    });
  return sortOrdersByDate([...orderMap.values()]);
}

function calculateSummary(cart, coupon) {
  const items = cart
    .map((line) => {
      const product = products.find((item) => item.id === line.productId);
      if (!product) return null;
      return {
        ...line,
        product,
        lineTotal: product.priceTRY * line.qty,
      };
    })
    .filter(Boolean);

  const subtotal = items.reduce((acc, item) => acc + item.lineTotal, 0);
  const discountPercent = coupon?.percent || 0;
  const discountValue = Math.round((subtotal * discountPercent) / 100);
  const total = Math.max(0, subtotal - discountValue);
  const shippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return {
    items,
    subtotal,
    discountPercent,
    discountValue,
    total,
    shippingRemaining,
    shippingProgress,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    hasFreeShipping: subtotal >= FREE_SHIPPING_THRESHOLD,
  };
}

function resolveAuthenticatedUserId() {
  const session = getSession();
  const user = getCurrentUser();
  if (!session?.userId || !user?.id) return "";
  if (String(session.userId) !== String(user.id)) return "";
  return String(session.userId);
}

function loadCartForUser(userId) {
  if (!userId) return [];
  return normalizeCart(loadJSON(keyForCart(userId), []));
}

function saveCartForUser(userId, cart) {
  if (!userId) return;
  saveJSON(keyForCart(userId), normalizeCart(cart));
}

function clearCartForUser(userId) {
  if (!userId) return;
  removeKey(keyForCart(userId));
}

function loadCouponForUser(userId) {
  if (!userId) return null;
  const coupon = loadJSON(keyForCoupon(userId), null);
  if (!coupon?.code || !Number(coupon?.percent)) return null;
  return coupon;
}

function saveCouponForUser(userId, coupon) {
  if (!userId) return;
  if (!coupon) {
    removeKey(keyForCoupon(userId));
    return;
  }
  saveJSON(keyForCoupon(userId), coupon);
}

function clearCouponForUser(userId) {
  if (!userId) return;
  removeKey(keyForCoupon(userId));
}

function loadOrdersForUser(userId) {
  if (!userId) return [];
  const rows = loadJSON(keyForOrders(userId), []);
  if (!Array.isArray(rows)) return [];
  return sortOrdersByDate(rows.filter((order) => order && typeof order === "object"));
}

function saveOrdersForUser(userId, orders) {
  if (!userId) return;
  saveJSON(keyForOrders(userId), sortOrdersByDate(orders));
}

function clearOrdersForUser(userId) {
  if (!userId) return;
  removeKey(keyForOrders(userId));
}

function clearLegacyCommerceKeys() {
  removeKey(LEGACY_CART_KEY);
  removeKey(LEGACY_COUPON_KEY);
  removeKey(LEGACY_ORDERS_KEY);
}

function loadGuestJSON(key, fallback) {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function saveGuestJSON(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore session storage failures silently
  }
}

function removeGuestKey(key) {
  try {
    sessionStorage.removeItem(key);
  } catch {
    // ignore session storage failures silently
  }
}

function loadGuestCart() {
  return normalizeCart(loadGuestJSON(GUEST_CART_KEY, []));
}

function saveGuestCart(cart) {
  saveGuestJSON(GUEST_CART_KEY, normalizeCart(cart));
}

function loadGuestCoupon() {
  const coupon = loadGuestJSON(GUEST_COUPON_KEY, null);
  if (!coupon?.code || !Number(coupon?.percent)) return null;
  return coupon;
}

function saveGuestCoupon(coupon) {
  if (!coupon) {
    removeGuestKey(GUEST_COUPON_KEY);
    return;
  }
  saveGuestJSON(GUEST_COUPON_KEY, coupon);
}

function clearGuestCommerce() {
  removeGuestKey(GUEST_CART_KEY);
  removeGuestKey(GUEST_COUPON_KEY);
}

function getCurrentHashPath() {
  if (typeof window === "undefined") return "/";
  const normalized = String(window.location.hash || "#/").replace(/^#/, "");
  const [path] = normalized.split("?");
  return path || "/";
}

export function createStore() {
  const listeners = [];
  const migratedUsers = new Set();

  const state = {
    config: {
      whatsappNumber: "905551112233",
      whatsappMessage:
        "Merhaba, ürünler hakkında bilgi almak ve sipariş desteği istemek istiyorum.",
    },
    activeUserId: "",
    cart: [],
    coupon: null,
  };

  function migrateLegacyDataForUser(userId) {
    if (!userId || migratedUsers.has(userId)) return;

    const scopedCart = loadCartForUser(userId);
    const legacyCart = normalizeCart(loadJSON(LEGACY_CART_KEY, []));
    if (!scopedCart.length && legacyCart.length) {
      saveCartForUser(userId, legacyCart);
    }

    const scopedCoupon = loadCouponForUser(userId);
    const legacyCoupon = loadJSON(LEGACY_COUPON_KEY, null);
    if (!scopedCoupon && legacyCoupon?.code && Number(legacyCoupon?.percent)) {
      saveCouponForUser(userId, legacyCoupon);
    }

    const scopedOrders = loadOrdersForUser(userId);
    const legacyOrders = loadJSON(LEGACY_ORDERS_KEY, []);
    if (Array.isArray(legacyOrders) && legacyOrders.length) {
      const filteredLegacyOrders = legacyOrders
        .filter((order) => {
          const owner = String(order?.userId || "").trim();
          return !owner || owner === userId;
        })
        .map((order) => ({
          ...order,
          userId,
        }));

      if (filteredLegacyOrders.length) {
        const mergedOrders = mergeOrdersById(scopedOrders, filteredLegacyOrders);
        saveOrdersForUser(userId, mergedOrders);
      }
    }

    clearLegacyCommerceKeys();
    migratedUsers.add(userId);
  }

  function syncScopedState({ migrateLegacy = false } = {}) {
    const userId = resolveAuthenticatedUserId();

    if (!userId) {
      if (state.activeUserId !== "guest") {
        state.activeUserId = "guest";
        state.cart = loadGuestCart();
        state.coupon = loadGuestCoupon();
        return true;
      }
      return false;
    }

    if (migrateLegacy) {
      migrateLegacyDataForUser(userId);
    }

    if (state.activeUserId === "guest") {
      // Guest cart/coupon should not leak into authenticated accounts.
      clearGuestCommerce();
    }

    if (state.activeUserId !== userId) {
      state.activeUserId = userId;
      state.cart = loadCartForUser(userId);
      state.coupon = loadCouponForUser(userId);
      return true;
    }

    return false;
  }

  function persistScopedState() {
    if (!state.activeUserId) return;
    if (state.activeUserId === "guest") {
      saveGuestCart(state.cart);
      saveGuestCoupon(state.coupon);
      return;
    }
    saveCartForUser(state.activeUserId, state.cart);
    saveCouponForUser(state.activeUserId, state.coupon);
  }

  function getAuthState() {
    const auth = getAuthSnapshot();
    const session = auth.session || getSession();
    const user = auth.user || getCurrentUser();
    const pendingAuth = getPendingAuth();
    return {
      session,
      user,
      isLoggedIn: Boolean(session?.userId && user?.id),
      auth: {
        mode: auth.mode,
        pendingEmail: auth.pendingEmail,
        otpRequestedAt: auth.otpRequestedAt,
        otpSessionId: auth.otpSessionId,
        pendingType: auth.pendingType,
        user,
      },
      pendingAuth,
      otpHint: getOtpHint(),
    };
  }

  function getOrdersForCurrentUser() {
    syncScopedState({ migrateLegacy: true });
    if (!state.activeUserId) return [];
    return loadOrdersForUser(state.activeUserId);
  }

  function getState() {
    syncScopedState({ migrateLegacy: true });
    return {
      ...state,
      cart: [...state.cart],
      coupon: state.coupon ? { ...state.coupon } : null,
      ...getAuthState(),
      orders: getOrdersForCurrentUser(),
    };
  }

  function emit() {
    syncScopedState({ migrateLegacy: true });
    persistScopedState();
    listeners.forEach((listener) => listener(getState()));
  }

  function getCommerceActor() {
    const userId = resolveAuthenticatedUserId();
    if (userId) return { ok: true, userId, isGuest: false };
    return { ok: true, userId: "", isGuest: true };
  }

  function addToCart({ productId, qty = 1, selectedSize = "" }) {
    getCommerceActor();

    const normalizedSize = selectedSize || "STD";
    const lineId = createLineId(productId, normalizedSize);
    const existing = state.cart.find((line) => line.lineId === lineId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ lineId, productId, qty, selectedSize: normalizedSize });
    }
    emit();
    return { ok: true };
  }

  function quickAdd(productId, selectedSize = "") {
    const product = products.find((item) => item.id === productId);
    if (!product) return { ok: false, message: "Ürün bulunamadı." };
    const defaultSize =
      selectedSize ||
      product.defaultSize ||
      product.variants.find((variant) => variant.stock > 0)?.size ||
      "STD";
    return addToCart({ productId, qty: 1, selectedSize: defaultSize });
  }

  function updateCartQuantity(lineId, qty) {
    getCommerceActor();

    const line = state.cart.find((item) => item.lineId === lineId);
    if (!line) return { ok: false, message: "Sepet satırı bulunamadı." };

    if (qty <= 0) {
      state.cart = state.cart.filter((item) => item.lineId !== lineId);
    } else {
      line.qty = qty;
    }
    emit();
    return { ok: true };
  }

  function removeFromCart(lineId) {
    getCommerceActor();

    state.cart = state.cart.filter((line) => line.lineId !== lineId);
    emit();
    return { ok: true };
  }

  function clearCartRuntime() {
    state.cart = [];
    state.coupon = null;
  }

  function clearCart() {
    getCommerceActor();
    clearCartRuntime();
    emit();
    return { ok: true };
  }

  function getCartSummary() {
    syncScopedState({ migrateLegacy: true });
    return calculateSummary(state.cart, state.coupon);
  }

  function getCartCount() {
    syncScopedState({ migrateLegacy: true });
    return state.cart.reduce((acc, line) => acc + line.qty, 0);
  }

  function getProductById(id) {
    return products.find((item) => item.id === id);
  }

  function getModelBySlug(slug) {
    return models.find((item) => item.slug === slug);
  }

  function searchProducts(term) {
    const query = term.trim().toLowerCase();
    if (!query) return [];
    return products.filter((product) => {
      const model = models.find((item) => item.slug === product.modelSlug);
      return [product.name, product.type, model?.name]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }

  function applyCoupon(code) {
    getCommerceActor();

    const percent = couponPercent(code);
    if (!percent) return { ok: false, message: "Kupon geçersiz." };

    state.coupon = { code: String(code).toUpperCase(), percent };
    emit();
    return { ok: true, message: `%${percent} indirim uygulandı.` };
  }

  function clearCoupon() {
    getCommerceActor();

    state.coupon = null;
    emit();
    return { ok: true };
  }

  function placeOrder(formData) {
    const actor = getCommerceActor();

    const summary = getCartSummary();
    if (!summary.items.length) {
      return { order: null, saved: false, error: "Sepetiniz boş." };
    }

    const orderId = `ORD-${Date.now()}`;
    const order = {
      id: orderId,
      userId: actor.userId || null,
      createdAt: new Date().toISOString(),
      total: summary.total,
      currency: "TRY",
      status: "Hazırlanıyor",
      items: summary.items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.priceTRY,
        qty: item.qty,
        selectedSize: item.selectedSize || "STD",
        lineTotal: item.lineTotal,
      })),
      addressSnapshot: {
        fullName: formData.fullName,
        phone: formData.phone,
        line1: formData.address,
        city: formData.city,
        district: formData.district,
        email: formData.email,
      },
    };

    if (!actor.isGuest && actor.userId) {
      const orders = loadOrdersForUser(actor.userId);
      orders.unshift(order);
      saveOrdersForUser(actor.userId, orders);
    }

    clearCartRuntime();
    emit();
    return { order, saved: !actor.isGuest };
  }

  function registerStartAction(payload) {
    const result = registerStart(payload);
    emit();
    return result;
  }

  function registerCompleteAction(payload) {
    const result = registerComplete(payload);
    if (result?.ok) {
      clearGuestCommerce();
      clearCartRuntime();
    }
    emit();
    return result;
  }

  function loginStartAction(payload) {
    const result = loginStart(payload);
    emit();
    return result;
  }

  function loginCompleteAction(payload) {
    const result = loginComplete(payload);
    if (result?.ok) {
      clearGuestCommerce();
      clearCartRuntime();
    }
    emit();
    return result;
  }

  function resendOtpAction() {
    const result = resendOtp();
    emit();
    return result;
  }

  function clearPendingAuthAction() {
    clearPendingAuth();
    emit();
  }

  function updateUserProfile(payload = {}) {
    const result = updateCurrentUserProfile({
      name: payload.fullName,
      email: payload.email,
    });
    emit();
    return result;
  }

  function logoutUser() {
    const activeUserId = state.activeUserId || resolveAuthenticatedUserId();
    if (activeUserId && activeUserId !== "guest") {
      clearCartForUser(activeUserId);
      clearCouponForUser(activeUserId);
      clearOrdersForUser(activeUserId);
    }

    clearGuestCommerce();
    clearLegacyCommerceKeys();
    logout();

    state.activeUserId = "guest";
    clearCartRuntime();
    emit();

    const currentPath = getCurrentHashPath();
    if (currentPath === "/cart" || currentPath === "/checkout") {
      window.location.hash = "#/";
    }

    return { ok: true };
  }

  syncScopedState({ migrateLegacy: true });

  return {
    models,
    products,
    subscribe(listener) {
      listeners.push(listener);
      return () => {
        const index = listeners.indexOf(listener);
        if (index >= 0) listeners.splice(index, 1);
      };
    },
    getState,
    getCartSummary,
    getCartCount,
    getProductById,
    getModelBySlug,
    searchProducts,
    addToCart,
    quickAdd,
    updateCartQuantity,
    removeFromCart,
    applyCoupon,
    clearCoupon,
    placeOrder,
    clearCart,
    getOrdersForCurrentUser,
    registerStart: registerStartAction,
    registerComplete: registerCompleteAction,
    loginStart: loginStartAction,
    loginComplete: loginCompleteAction,
    resendOtp: resendOtpAction,
    clearPendingAuth: clearPendingAuthAction,
    updateUserProfile,
    logoutUser,
  };
}
