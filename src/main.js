import "../styles/input.css";
import { createRouter } from "./router";
import { createStore } from "./store";
import { createLayout } from "./ui/layout";
import { renderAccountPage } from "./ui/pages/account";
import { renderCartPage } from "./ui/pages/cart";
import { renderCategoriesPage } from "./ui/pages/categories";
import { renderCategoryPage } from "./ui/pages/category";
import { renderCheckoutPage } from "./ui/pages/checkout";
import { renderDiscoverPage } from "./ui/pages/discover";
import { renderHomePage } from "./ui/pages/home";
import { renderModelPage } from "./ui/pages/model";
import { renderProductPage } from "./ui/pages/product";
import { renderReviewsPage } from "./ui/pages/reviews";
import { renderSupportFaqPage } from "./ui/pages/support-faq";
import { renderSupportKvkkPage } from "./ui/pages/support-kvkk";
import { renderSupportShippingReturnsPage } from "./ui/pages/support-shipping-returns";
import { attachImgFallback } from "./utils/images";

const appRoot = document.querySelector("#app");
const store = createStore();
const layout = createLayout(appRoot, store);
attachImgFallback(appRoot);

const routes = [
  { path: "/", page: renderHomePage },
  { path: "/discover", page: renderDiscoverPage },
  { path: "/collections", page: renderCategoriesPage },
  { path: "/categories", page: renderCategoriesPage },
  { path: "/model/:slug", page: renderModelPage },
  { path: "/category/:slug", page: renderCategoryPage },
  { path: "/product/:id", page: renderProductPage },
  { path: "/cart", page: renderCartPage },
  { path: "/checkout", page: renderCheckoutPage },
  { path: "/account", page: renderAccountPage },
  { path: "/reviews", page: renderReviewsPage },
  { path: "/support/faq", page: renderSupportFaqPage },
  { path: "/support/shipping-returns", page: renderSupportShippingReturnsPage },
  { path: "/support/kvkk", page: renderSupportKvkkPage },
];

const router = createRouter({
  routes,
  render: ({ route, params, query }) => {
    const pageNode = route.page({ params, query, store });
    layout.setPage(pageNode);
    attachImgFallback(appRoot);
    layout.syncCartBadge();
  },
  onNotFound: () => {
    const notFound = document.createElement("section");
    notFound.className =
      "mx-auto max-w-5xl px-4 py-24 sm:px-6 lg:px-8 text-center space-y-4";
    notFound.innerHTML = `
      <p class="text-accent-gold uppercase tracking-[0.2em] text-xs">404</p>
      <h1 class="text-3xl font-bold">Sayfa Bulunamadı</h1>
      <p class="text-text-muted">Aradığınız rota bulunamadı.</p>
      <a class="inline-flex rounded-xl border border-stroke-soft px-4 py-2 hover:shadow-glow transition" href="#/">Ana Sayfaya Dön</a>
    `;
    layout.setPage(notFound);
    attachImgFallback(appRoot);
  },
});

store.subscribe(() => {
  layout.syncCartBadge();
  layout.syncUserBadge();
});
router.start();
