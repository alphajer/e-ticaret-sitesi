import { c as escape_html, e as ensure_array_like, b as attr } from "../../../../../chunks/index2.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    function currency(value) {
      return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" }).format(Number(value || 0));
    }
    $$renderer2.push(`<div class="space-y-6"><div class="flex items-center justify-between"><div><h1 class="text-2xl font-bold text-white">${escape_html(data.customer.full_name)}</h1> <p class="text-navy-400 mt-1">${escape_html(data.customer.email)}</p></div> <a class="text-gold-400 hover:text-gold-300" href="/admin/customers">Back</a></div> <div class="grid grid-cols-1 lg:grid-cols-3 gap-4"><div class="bg-navy-900 rounded-xl border border-navy-800 p-5"><h2 class="text-lg font-semibold text-white mb-2">Profile</h2> <p class="text-sm text-navy-300">Phone: <span class="text-white">${escape_html(data.customer.phone || "-")}</span></p> <p class="text-sm text-navy-300">Created: <span class="text-white">${escape_html(String(data.customer.created_at).slice(0, 19))}</span></p></div> <div class="bg-navy-900 rounded-xl border border-navy-800 p-5 lg:col-span-2"><h2 class="text-lg font-semibold text-white mb-2">Orders</h2> <div class="overflow-x-auto"><table class="w-full"><thead class="bg-navy-800/50"><tr><th class="px-4 py-2 text-left text-xs text-navy-300">Order</th><th class="px-4 py-2 text-left text-xs text-navy-300">Status</th><th class="px-4 py-2 text-left text-xs text-navy-300">Total</th><th class="px-4 py-2 text-left text-xs text-navy-300">Date</th></tr></thead><tbody class="divide-y divide-navy-800">`);
    const each_array = ensure_array_like(data.orders);
    if (each_array.length !== 0) {
      $$renderer2.push("<!--[-->");
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let order = each_array[$$index];
        $$renderer2.push(`<tr><td class="px-4 py-3 text-sm text-white"><a class="hover:text-gold-400"${attr("href", "/admin/orders/" + order.id)}>${escape_html(order.order_number)}</a></td><td class="px-4 py-3 text-sm text-navy-300">${escape_html(order.status)}</td><td class="px-4 py-3 text-sm text-white">${escape_html(currency(order.grand_total))}</td><td class="px-4 py-3 text-sm text-navy-300">${escape_html(String(order.created_at).slice(0, 19))}</td></tr>`);
      }
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<tr><td colspan="4" class="px-4 py-6 text-center text-navy-400">No orders</td></tr>`);
    }
    $$renderer2.push(`<!--]--></tbody></table></div></div></div> <div class="bg-navy-900 rounded-xl border border-navy-800 p-5"><h2 class="text-lg font-semibold text-white mb-2">Reviews</h2> <div class="overflow-x-auto"><table class="w-full"><thead class="bg-navy-800/50"><tr><th class="px-4 py-2 text-left text-xs text-navy-300">Product</th><th class="px-4 py-2 text-left text-xs text-navy-300">Rating</th><th class="px-4 py-2 text-left text-xs text-navy-300">Status</th><th class="px-4 py-2 text-left text-xs text-navy-300">Date</th></tr></thead><tbody class="divide-y divide-navy-800">`);
    const each_array_1 = ensure_array_like(data.reviews);
    if (each_array_1.length !== 0) {
      $$renderer2.push("<!--[-->");
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let review = each_array_1[$$index_1];
        $$renderer2.push(`<tr><td class="px-4 py-3 text-sm text-white">${escape_html(review.product_title)}</td><td class="px-4 py-3 text-sm text-white">${escape_html(review.rating)}/5</td><td class="px-4 py-3 text-sm text-navy-300">${escape_html(review.status)}</td><td class="px-4 py-3 text-sm text-navy-300">${escape_html(String(review.created_at).slice(0, 19))}</td></tr>`);
      }
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<tr><td colspan="4" class="px-4 py-6 text-center text-navy-400">No reviews</td></tr>`);
    }
    $$renderer2.push(`<!--]--></tbody></table></div></div></div>`);
  });
}
export {
  _page as default
};
