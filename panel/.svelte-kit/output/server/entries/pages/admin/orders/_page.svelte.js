import { d as derived, c as escape_html, b as attr } from "../../../../chunks/index2.js";
import { F as FilterBar, D as DataTable } from "../../../../chunks/FilterBar.js";
import { B as Badge } from "../../../../chunks/Badge.js";
import { M as Modal, B as Button } from "../../../../chunks/Button.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let orders = derived(() => data.orders);
    let loading = false;
    let searchQuery = "";
    let statusFilter = "";
    let showDetailModal = false;
    const columns = [
      { key: "order_number", label: "Sipariş No", sortable: true },
      { key: "customer", label: "Müşteri", sortable: true },
      { key: "items", label: "Kalem", width: "80px" },
      { key: "total", label: "Tutar", sortable: true, width: "120px" },
      { key: "status", label: "Durum", width: "130px" },
      { key: "date", label: "Tarih", sortable: true, width: "150px" },
      { key: "actions", label: "", width: "100px" }
    ];
    function filteredData() {
      let result = orders();
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        result = result.filter((o) => o.order_number.toLowerCase().includes(query) || o.full_name && o.full_name.toLowerCase().includes(query) || o.email && o.email.toLowerCase().includes(query));
      }
      return result;
    }
    function formatCurrency(amount) {
      return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" }).format(amount);
    }
    function formatDate(date) {
      return new Date(date).toLocaleDateString("tr-TR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    }
    function getStatusColor(status) {
      const colors = {
        "PREPARING": "warning",
        "SHIPPED": "info",
        "DELIVERED": "success",
        "CANCELLED": "danger"
      };
      return colors[status] || "neutral";
    }
    function getStatusLabel(status) {
      const labels = {
        "PREPARING": "Hazırlanıyor",
        "SHIPPED": "Kargoda",
        "DELIVERED": "Teslim Edildi",
        "CANCELLED": "İptal"
      };
      return labels[status] || status;
    }
    async function updateStatus(orderId, status) {
      try {
        const formData = new FormData();
        formData.append("id", orderId);
        formData.append("status", status);
        const response = await fetch("?/updateStatus", { method: "POST", body: formData });
        if (response.ok) {
          window.location.reload();
        }
      } catch (e) {
        console.error(e);
        alert("Durum güncellenirken hata oluştu");
      }
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<div class="space-y-6"><div class="flex items-center justify-between"><div><h1 class="text-2xl font-bold text-white">Siparişler</h1> <p class="text-navy-400 mt-1">Siparişleri yönetin</p></div></div> `);
      FilterBar($$renderer3, {
        onSearch: (q) => searchQuery = q,
        searchPlaceholder: "Sipariş no veya müşteri ara...",
        children: ($$renderer4) => {
          $$renderer4.select(
            {
              value: statusFilter,
              class: "px-4 py-2 bg-navy-900 border border-navy-700 rounded-lg text-white focus:outline-none focus:border-gold-400"
            },
            ($$renderer5) => {
              $$renderer5.option({ value: "" }, ($$renderer6) => {
                $$renderer6.push(`Tüm Durumlar`);
              });
              $$renderer5.option({ value: "PREPARING" }, ($$renderer6) => {
                $$renderer6.push(`Hazırlanıyor`);
              });
              $$renderer5.option({ value: "SHIPPED" }, ($$renderer6) => {
                $$renderer6.push(`Kargoda`);
              });
              $$renderer5.option({ value: "DELIVERED" }, ($$renderer6) => {
                $$renderer6.push(`Teslim Edildi`);
              });
              $$renderer5.option({ value: "CANCELLED" }, ($$renderer6) => {
                $$renderer6.push(`İptal`);
              });
            }
          );
        }
      });
      $$renderer3.push(`<!----> `);
      {
        let children = function($$renderer4, { row }) {
          $$renderer4.push(`<td class="px-6 py-4 whitespace-nowrap"><span class="text-sm font-medium text-white">${escape_html(row.order_number)}</span></td> <td class="px-6 py-4"><div class="flex flex-col"><span class="text-sm text-white">${escape_html(row.full_name || "Misafir")}</span> `);
          if (row.email) {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`<span class="text-xs text-navy-500">${escape_html(row.email)}</span>`);
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--></div></td> <td class="px-6 py-4 whitespace-nowrap text-sm text-navy-400">${escape_html(row.item_count)} kalem</td> <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">${escape_html(formatCurrency(row.grand_total))}</td> <td class="px-6 py-4 whitespace-nowrap">`);
          Badge($$renderer4, {
            variant: getStatusColor(row.status),
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->${escape_html(getStatusLabel(row.status))}`);
            }
          });
          $$renderer4.push(`<!----></td> <td class="px-6 py-4 whitespace-nowrap text-sm text-navy-400">${escape_html(formatDate(row.created_at))}</td> <td class="px-6 py-4 whitespace-nowrap text-right"><div class="flex items-center justify-end gap-2"><a${attr("href", "/admin/orders/" + row.id)} class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800" title="Detay"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg></a> `);
          $$renderer4.select(
            {
              value: row.status,
              onchange: (e) => updateStatus(row.id, e.currentTarget.value),
              class: "px-2 py-1 text-xs bg-navy-900 border border-navy-700 rounded text-white focus:outline-none focus:border-gold-400"
            },
            ($$renderer5) => {
              $$renderer5.option({ value: "PREPARING" }, ($$renderer6) => {
                $$renderer6.push(`Hazırlanıyor`);
              });
              $$renderer5.option({ value: "SHIPPED" }, ($$renderer6) => {
                $$renderer6.push(`Kargoya Ver`);
              });
              $$renderer5.option({ value: "DELIVERED" }, ($$renderer6) => {
                $$renderer6.push(`Teslim Edildi`);
              });
              $$renderer5.option({ value: "CANCELLED" }, ($$renderer6) => {
                $$renderer6.push(`İptal Et`);
              });
            }
          );
          $$renderer4.push(`</div></td>`);
        };
        DataTable($$renderer3, {
          columns,
          data: filteredData(),
          loading,
          emptyMessage: "Sipariş bulunamadı",
          children
        });
      }
      $$renderer3.push(`<!----></div> `);
      {
        let children = function($$renderer4) {
          {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]-->`);
        }, footer = function($$renderer4) {
          $$renderer4.push(`<div class="flex justify-end">`);
          Button($$renderer4, {
            variant: "secondary",
            onclick: () => showDetailModal = false,
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->Kapat`);
            }
          });
          $$renderer4.push(`<!----></div>`);
        };
        Modal($$renderer3, {
          title: "Sipariş Detayı",
          size: "lg",
          onClose: () => showDetailModal = false,
          get open() {
            return showDetailModal;
          },
          set open($$value) {
            showDetailModal = $$value;
            $$settled = false;
          },
          children,
          footer,
          $$slots: { default: true, footer: true }
        });
      }
      $$renderer3.push(`<!---->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
  });
}
export {
  _page as default
};
