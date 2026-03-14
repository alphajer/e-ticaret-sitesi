import { c as escape_html, e as ensure_array_like, a as attr_class, s as stringify } from "../../../chunks/index2.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const periodRows = data.periodRows;
    function formatCurrency(amount) {
      return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" }).format(amount || 0);
    }
    function getStatusColor(status) {
      const colors = {
        PREPARING: "bg-blue-500/20 text-blue-400",
        SHIPPED: "bg-yellow-500/20 text-yellow-400",
        DELIVERED: "bg-green-500/20 text-green-400",
        CANCELLED: "bg-red-500/20 text-red-400"
      };
      return colors[status] || "bg-gray-500/20 text-gray-400";
    }
    $$renderer2.push(`<div class="space-y-8"><div><h1 class="text-3xl font-bold text-white">Dashboard</h1> <p class="text-navy-300 mt-1">Admin overview</p></div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4"><div class="bg-navy-900 rounded-xl p-6 border border-navy-800"><p class="text-navy-400 text-sm">Total Orders</p> <p class="text-2xl font-bold text-white">${escape_html(data.stats.totalOrders)}</p></div> <div class="bg-navy-900 rounded-xl p-6 border border-navy-800"><p class="text-navy-400 text-sm">Total Revenue</p> <p class="text-2xl font-bold text-white">${escape_html(formatCurrency(Number(data.stats.totalRevenue)))}</p></div> <div class="bg-navy-900 rounded-xl p-6 border border-navy-800"><p class="text-navy-400 text-sm">Active Products</p> <p class="text-2xl font-bold text-white">${escape_html(data.stats.activeProducts)}</p></div> <div class="bg-navy-900 rounded-xl p-6 border border-navy-800"><p class="text-navy-400 text-sm">Passive Products</p> <p class="text-2xl font-bold text-white">${escape_html(data.stats.passiveProducts)}</p></div> <div class="bg-navy-900 rounded-xl p-6 border border-navy-800"><p class="text-navy-400 text-sm">Customers</p> <p class="text-2xl font-bold text-white">${escape_html(data.stats.totalCustomers)}</p></div> <div class="bg-navy-900 rounded-xl p-6 border border-navy-800"><p class="text-navy-400 text-sm">Pending Reviews</p> <p class="text-2xl font-bold text-white">${escape_html(data.stats.pendingReviews)}</p></div></div> <div class="grid grid-cols-1 lg:grid-cols-2 gap-6"><div class="bg-navy-900 rounded-xl border border-navy-800 overflow-hidden"><div class="flex items-center justify-between p-6 border-b border-navy-800"><h2 class="text-lg font-semibold text-white">Recent Orders</h2> <a href="/admin/orders" class="text-gold-400 hover:text-gold-300 text-sm font-medium">View all</a></div> <div class="overflow-x-auto"><table class="w-full"><thead class="bg-navy-800/50"><tr><th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">Order</th><th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">Customer</th><th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">Total</th><th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">Status</th></tr></thead><tbody class="divide-y divide-navy-800">`);
    const each_array = ensure_array_like(data.recentOrders);
    if (each_array.length !== 0) {
      $$renderer2.push("<!--[-->");
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let order = each_array[$$index];
        $$renderer2.push(`<tr class="hover:bg-navy-800/30 transition-colors"><td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">${escape_html(order.order_number)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-navy-300">${escape_html(order.full_name || "Guest")}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">${escape_html(formatCurrency(Number(order.grand_total)))}</td><td class="px-6 py-4 whitespace-nowrap"><span${attr_class(`px-2 py-1 text-xs font-medium rounded-full ${stringify(getStatusColor(order.status))}`)}>${escape_html(order.status)}</span></td></tr>`);
      }
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<tr><td colspan="4" class="px-6 py-8 text-center text-navy-400">No orders yet</td></tr>`);
    }
    $$renderer2.push(`<!--]--></tbody></table></div></div> <div class="bg-navy-900 rounded-xl border border-navy-800 overflow-hidden"><div class="flex items-center justify-between p-6 border-b border-navy-800"><h2 class="text-lg font-semibold text-white">Best Sellers (30d)</h2> <a href="#reports" class="text-gold-400 hover:text-gold-300 text-sm font-medium">Reports</a></div> <div class="overflow-x-auto"><table class="w-full"><thead class="bg-navy-800/50"><tr><th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">#</th><th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">Product</th><th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">Sold</th><th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">Revenue</th></tr></thead><tbody class="divide-y divide-navy-800">`);
    const each_array_1 = ensure_array_like(data.bestSellers);
    if (each_array_1.length !== 0) {
      $$renderer2.push("<!--[-->");
      for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
        let item = each_array_1[i];
        $$renderer2.push(`<tr class="hover:bg-navy-800/30 transition-colors"><td class="px-6 py-4 whitespace-nowrap text-sm text-gold-400 font-bold">${escape_html(i + 1)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">${escape_html(item.title)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-navy-300">${escape_html(item.sold_qty)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">${escape_html(formatCurrency(Number(item.revenue)))}</td></tr>`);
      }
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<tr><td colspan="4" class="px-6 py-8 text-center text-navy-400">No sales yet</td></tr>`);
    }
    $$renderer2.push(`<!--]--></tbody></table></div></div></div> <div id="reports" class="space-y-6"><div><h2 class="text-2xl font-bold text-white">Reports</h2> <p class="text-navy-400 mt-1">Merged dashboard reporting section</p></div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"><div class="bg-navy-900 rounded-xl p-5 border border-navy-800"><p class="text-navy-400 text-sm">Total Orders</p> <p class="text-2xl font-bold text-white">${escape_html(data.summary.total_orders)}</p></div> <div class="bg-navy-900 rounded-xl p-5 border border-navy-800"><p class="text-navy-400 text-sm">Revenue</p> <p class="text-2xl font-bold text-white">${escape_html(formatCurrency(Number(data.summary.total_revenue)))}</p></div> <div class="bg-navy-900 rounded-xl p-5 border border-navy-800"><p class="text-navy-400 text-sm">Avg Order</p> <p class="text-2xl font-bold text-white">${escape_html(formatCurrency(Number(data.summary.avg_order)))}</p></div> <div class="bg-navy-900 rounded-xl p-5 border border-navy-800"><p class="text-navy-400 text-sm">Cancel Rate</p> <p class="text-2xl font-bold text-white">${escape_html((Number(data.summary.cancel_rate) * 100).toFixed(2))}%</p></div></div> <div class="bg-navy-900 rounded-xl border border-navy-800 overflow-hidden"><div class="px-6 py-4 border-b border-navy-800"><h3 class="text-lg font-semibold text-white">Daily Orders (last 30 rows)</h3></div> <div class="overflow-x-auto"><table class="w-full"><thead class="bg-navy-800/50"><tr><th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase">Date</th><th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase">Orders</th><th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase">Revenue</th></tr></thead><tbody class="divide-y divide-navy-800">`);
    const each_array_2 = ensure_array_like(periodRows);
    if (each_array_2.length !== 0) {
      $$renderer2.push("<!--[-->");
      for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
        let row = each_array_2[$$index_2];
        $$renderer2.push(`<tr><td class="px-6 py-4 text-sm text-white">${escape_html(String(row.period_date).slice(0, 10))}</td><td class="px-6 py-4 text-sm text-navy-300">${escape_html(row.order_count)}</td><td class="px-6 py-4 text-sm text-white">${escape_html(formatCurrency(Number(row.revenue)))}</td></tr>`);
      }
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<tr><td colspan="3" class="px-6 py-8 text-center text-navy-400">No data</td></tr>`);
    }
    $$renderer2.push(`<!--]--></tbody></table></div></div></div></div>`);
  });
}
export {
  _page as default
};
