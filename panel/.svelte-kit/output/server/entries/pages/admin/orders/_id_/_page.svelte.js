import { c as escape_html, e as ensure_array_like } from "../../../../../chunks/index2.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    function currency(value) {
      return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" }).format(Number(value || 0));
    }
    $$renderer2.push(`<div class="space-y-6"><div class="flex items-center justify-between"><div><h1 class="text-2xl font-bold text-white">Order ${escape_html(data.order.order_number)}</h1> <p class="text-navy-400 mt-1">Order detail page</p></div> <a class="text-gold-400 hover:text-gold-300" href="/admin/orders">Back</a></div> <form method="POST" action="?/updateStatus" class="bg-navy-900 rounded-xl border border-navy-800 p-4 flex items-end gap-3"><div><label for="od-status" class="block text-sm text-navy-300 mb-1">Status</label> <select id="od-status" name="status" class="px-4 py-2 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
    $$renderer2.option(
      {
        value: "PREPARING",
        selected: data.order.status === "PREPARING"
      },
      ($$renderer3) => {
        $$renderer3.push(`PREPARING`);
      }
    );
    $$renderer2.option({ value: "SHIPPED", selected: data.order.status === "SHIPPED" }, ($$renderer3) => {
      $$renderer3.push(`SHIPPED`);
    });
    $$renderer2.option(
      {
        value: "DELIVERED",
        selected: data.order.status === "DELIVERED"
      },
      ($$renderer3) => {
        $$renderer3.push(`DELIVERED`);
      }
    );
    $$renderer2.option(
      {
        value: "CANCELLED",
        selected: data.order.status === "CANCELLED"
      },
      ($$renderer3) => {
        $$renderer3.push(`CANCELLED`);
      }
    );
    $$renderer2.push(`</select></div> <button class="px-4 py-2 bg-gold-500 text-black rounded-lg font-medium" type="submit">Update</button></form> <div class="grid grid-cols-1 lg:grid-cols-3 gap-4"><div class="bg-navy-900 rounded-xl border border-navy-800 p-5 lg:col-span-2"><h2 class="text-lg font-semibold text-white mb-3">Items</h2> <div class="overflow-x-auto"><table class="w-full"><thead class="bg-navy-800/50"><tr><th class="px-4 py-2 text-left text-xs text-navy-300">Product</th><th class="px-4 py-2 text-left text-xs text-navy-300">SKU</th><th class="px-4 py-2 text-left text-xs text-navy-300">Qty</th><th class="px-4 py-2 text-left text-xs text-navy-300">Unit</th><th class="px-4 py-2 text-left text-xs text-navy-300">Line</th></tr></thead><tbody class="divide-y divide-navy-800"><!--[-->`);
    const each_array = ensure_array_like(data.items);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let item = each_array[$$index];
      $$renderer2.push(`<tr><td class="px-4 py-3 text-sm text-white">${escape_html(item.product_title)}</td><td class="px-4 py-3 text-sm text-navy-300">${escape_html(item.sku || "-")}</td><td class="px-4 py-3 text-sm text-navy-300">${escape_html(item.quantity)}</td><td class="px-4 py-3 text-sm text-white">${escape_html(currency(item.unit_price))}</td><td class="px-4 py-3 text-sm text-white">${escape_html(currency(item.line_total))}</td></tr>`);
    }
    $$renderer2.push(`<!--]--></tbody></table></div></div> <div class="bg-navy-900 rounded-xl border border-navy-800 p-5 space-y-2"><h2 class="text-lg font-semibold text-white mb-3">Summary</h2> <p class="text-navy-300 text-sm">Customer: <span class="text-white">${escape_html(data.order.full_name || "-")}</span></p> <p class="text-navy-300 text-sm">Email: <span class="text-white">${escape_html(data.order.email || "-")}</span></p> <p class="text-navy-300 text-sm">Address: <span class="text-white">${escape_html(data.order.address_line || "-")}</span></p> <hr class="border-navy-800"/> <p class="text-navy-300 text-sm">Subtotal: <span class="text-white">${escape_html(currency(data.order.subtotal))}</span></p> <p class="text-navy-300 text-sm">Discount: <span class="text-white">${escape_html(currency(data.order.discount_total))}</span></p> <p class="text-navy-300 text-sm">Shipping: <span class="text-white">${escape_html(currency(data.order.shipping_total))}</span></p> <p class="text-navy-300 text-sm">Grand Total: <span class="text-gold-400 font-semibold">${escape_html(currency(data.order.grand_total))}</span></p></div></div></div>`);
  });
}
export {
  _page as default
};
