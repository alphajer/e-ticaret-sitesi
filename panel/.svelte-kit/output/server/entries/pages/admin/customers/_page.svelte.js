import { d as derived, b as attr, c as escape_html } from "../../../../chunks/index2.js";
import { F as FilterBar, D as DataTable } from "../../../../chunks/FilterBar.js";
import { M as Modal, B as Button } from "../../../../chunks/Button.js";
import { C as ConfirmDialog } from "../../../../chunks/ConfirmDialog.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let customers = derived(() => data.customers);
    let loading = false;
    let searchQuery = "";
    let showModal = false;
    let showDeleteDialog = false;
    let editingCustomer = null;
    let saving = false;
    let deletingId = "";
    let showDetailModal = false;
    let formData = { full_name: "", email: "", phone: "" };
    const columns = [
      { key: "full_name", label: "Müşteri", sortable: true },
      { key: "email", label: "E-posta", sortable: true },
      { key: "phone", label: "Telefon", width: "140px" },
      { key: "orders", label: "Sipariş", width: "100px" },
      {
        key: "spent",
        label: "Toplam Harcama",
        sortable: true,
        width: "140px"
      },
      {
        key: "created_at",
        label: "Kayıt Tarihi",
        sortable: true,
        width: "140px"
      },
      { key: "actions", label: "", width: "120px" }
    ];
    function filteredData() {
      if (!searchQuery) return customers();
      const query = searchQuery.toLowerCase();
      return customers().filter((c) => c.full_name.toLowerCase().includes(query) || c.email.toLowerCase().includes(query) || c.phone && c.phone.includes(query));
    }
    function formatCurrency(amount) {
      return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" }).format(amount);
    }
    function formatDate(date) {
      return new Date(date).toLocaleDateString("tr-TR", { day: "2-digit", month: "2-digit", year: "numeric" });
    }
    function openAddModal() {
      editingCustomer = null;
      formData = { full_name: "", email: "", phone: "" };
      showModal = true;
    }
    async function handleDelete() {
      try {
        const formData2 = new FormData();
        formData2.append("id", deletingId);
        const response = await fetch("?/delete", { method: "POST", body: formData2 });
        if (response.ok) {
          window.location.reload();
        } else {
          alert("Silme sırasında hata oluştu");
        }
      } catch (e) {
        console.error(e);
        alert("Silme sırasında hata oluştu");
      }
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<div class="space-y-6"><div class="flex items-center justify-between"><div><h1 class="text-2xl font-bold text-white">Müşteriler</h1> <p class="text-navy-400 mt-1">Müşterileri yönetin</p></div></div> `);
      {
        let actions = function($$renderer4) {
          Button($$renderer4, {
            onclick: openAddModal,
            children: ($$renderer5) => {
              $$renderer5.push(`<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg> Yeni Müşteri`);
            }
          });
        };
        FilterBar($$renderer3, {
          onSearch: (q) => searchQuery = q,
          searchPlaceholder: "Müşteri ara...",
          actions
        });
      }
      $$renderer3.push(`<!----> `);
      {
        let children = function($$renderer4, { row }) {
          $$renderer4.push(`<td class="px-6 py-4"><a${attr("href", "/admin/customers/" + row.id)} class="text-left hover:text-gold-400 transition-colors block"><div class="text-sm font-medium text-white">${escape_html(row.full_name)}</div></a></td> <td class="px-6 py-4 text-sm text-navy-400">${escape_html(row.email)}</td> <td class="px-6 py-4 text-sm text-navy-400">${escape_html(row.phone || "-")}</td> <td class="px-6 py-4 text-sm text-white">${escape_html(row.order_count)}</td> <td class="px-6 py-4 text-sm font-medium text-gold-400">${escape_html(formatCurrency(row.total_spent))}</td> <td class="px-6 py-4 text-sm text-navy-400">${escape_html(formatDate(row.created_at))}</td> <td class="px-6 py-4 text-right"><div class="flex items-center justify-end gap-1"><button class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800" title="Düzenle"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></button> <button class="p-1.5 rounded-lg text-navy-400 hover:text-red-400 hover:bg-navy-800" title="Sil"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div></td>`);
        };
        DataTable($$renderer3, {
          columns,
          data: filteredData(),
          loading,
          emptyMessage: "Müşteri bulunamadı",
          children
        });
      }
      $$renderer3.push(`<!----></div> `);
      {
        let children = function($$renderer4) {
          $$renderer4.push(`<form class="space-y-4"><input type="hidden" name="id"${attr("value", editingCustomer?.id || "")}/> <div><label class="block text-sm font-medium text-navy-300 mb-1">Ad Soyad *</label> <input name="full_name" type="text"${attr("value", formData.full_name)} required="" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div> <div><label class="block text-sm font-medium text-navy-300 mb-1">E-posta *</label> <input name="email" type="email"${attr("value", formData.email)} required="" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div> <div><label class="block text-sm font-medium text-navy-300 mb-1">Telefon</label> <input name="phone" type="tel"${attr("value", formData.phone)} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div> <div class="flex justify-end gap-3 pt-4">`);
          Button($$renderer4, {
            variant: "secondary",
            onclick: () => showModal = false,
            type: "button",
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->İptal`);
            }
          });
          $$renderer4.push(`<!----> `);
          Button($$renderer4, {
            variant: "primary",
            loading: saving,
            type: "submit",
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->${escape_html(editingCustomer ? "Güncelle" : "Kaydet")}`);
            }
          });
          $$renderer4.push(`<!----></div></form>`);
        };
        Modal($$renderer3, {
          title: editingCustomer ? "Müşteri Düzenle" : "Yeni Müşteri",
          size: "md",
          onClose: () => showModal = false,
          get open() {
            return showModal;
          },
          set open($$value) {
            showModal = $$value;
            $$settled = false;
          },
          children,
          $$slots: { default: true }
        });
      }
      $$renderer3.push(`<!----> `);
      {
        let children = function($$renderer4) {
          {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]-->`);
        };
        Modal($$renderer3, {
          title: "Müşteri Detayı",
          size: "md",
          onClose: () => showDetailModal = false,
          get open() {
            return showDetailModal;
          },
          set open($$value) {
            showDetailModal = $$value;
            $$settled = false;
          },
          children,
          $$slots: { default: true }
        });
      }
      $$renderer3.push(`<!----> `);
      ConfirmDialog($$renderer3, {
        title: "Müşteri Sil",
        message: "Bu müşteriyi silmek istediğinizden emin misiniz?",
        confirmText: "Sil",
        onConfirm: handleDelete,
        onCancel: () => showDeleteDialog = false,
        get open() {
          return showDeleteDialog;
        },
        set open($$value) {
          showDeleteDialog = $$value;
          $$settled = false;
        }
      });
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
