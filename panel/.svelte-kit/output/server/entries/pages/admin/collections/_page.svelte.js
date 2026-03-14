import { d as derived, c as escape_html, b as attr } from "../../../../chunks/index2.js";
import { F as FilterBar, D as DataTable } from "../../../../chunks/FilterBar.js";
import { B as Badge } from "../../../../chunks/Badge.js";
import { M as Modal, B as Button } from "../../../../chunks/Button.js";
import { C as ConfirmDialog } from "../../../../chunks/ConfirmDialog.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let collections = derived(() => data.collections);
    let loading = false;
    let searchQuery = "";
    let statusFilter = "";
    let showModal = false;
    let showDeleteDialog = false;
    let editingCollection = null;
    let saving = false;
    let deletingId = "";
    let formData = {
      title: "",
      slug: "",
      subtitle: "",
      description: "",
      hero_text: "",
      accent: "",
      status: "DRAFT",
      start_at: "",
      end_at: ""
    };
    const columns = [
      { key: "cover", label: "", width: "80px" },
      { key: "title", label: "Koleksiyon", sortable: true },
      { key: "accent", label: "Akcent", width: "100px" },
      { key: "products", label: "Ürün", width: "80px" },
      { key: "status", label: "Durum", width: "100px" },
      { key: "date", label: "Tarih", width: "140px" },
      { key: "actions", label: "", width: "120px" }
    ];
    function filteredData() {
      let result = collections();
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        result = result.filter((c) => c.title.toLowerCase().includes(query) || c.slug.toLowerCase().includes(query));
      }
      return result;
    }
    function formatDateRange(start, end) {
      if (!start && !end) return "-";
      const opts = { day: "2-digit", month: "2-digit", year: "numeric" };
      const s = start ? new Date(start).toLocaleDateString("tr-TR", opts) : "";
      const e = end ? new Date(end).toLocaleDateString("tr-TR", opts) : "";
      return `${s} - ${e}`;
    }
    function openAddModal() {
      editingCollection = null;
      formData = {
        title: "",
        slug: "",
        subtitle: "",
        description: "",
        hero_text: "",
        accent: "",
        status: "DRAFT",
        start_at: "",
        end_at: ""
      };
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
      $$renderer3.push(`<div class="space-y-6"><div class="flex items-center justify-between"><div><h1 class="text-2xl font-bold text-white">Koleksiyonlar</h1> <p class="text-navy-400 mt-1">Koleksiyonları yönetin</p></div></div> `);
      {
        let actions = function($$renderer4) {
          Button($$renderer4, {
            onclick: openAddModal,
            children: ($$renderer5) => {
              $$renderer5.push(`<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg> Yeni Koleksiyon`);
            }
          });
        };
        FilterBar($$renderer3, {
          onSearch: (q) => searchQuery = q,
          searchPlaceholder: "Koleksiyon ara...",
          actions,
          children: ($$renderer4) => {
            $$renderer4.select(
              {
                value: statusFilter,
                class: "px-4 py-2 bg-navy-900 border border-navy-700 rounded-lg text-white"
              },
              ($$renderer5) => {
                $$renderer5.option({ value: "" }, ($$renderer6) => {
                  $$renderer6.push(`Tüm Durumlar`);
                });
                $$renderer5.option({ value: "DRAFT" }, ($$renderer6) => {
                  $$renderer6.push(`Taslak`);
                });
                $$renderer5.option({ value: "ACTIVE" }, ($$renderer6) => {
                  $$renderer6.push(`Aktif`);
                });
                $$renderer5.option({ value: "ARCHIVED" }, ($$renderer6) => {
                  $$renderer6.push(`Arşiv`);
                });
              }
            );
          }
        });
      }
      $$renderer3.push(`<!----> `);
      {
        let children = function($$renderer4, { row }) {
          $$renderer4.push(`<td class="px-6 py-4 whitespace-nowrap"><div class="w-12 h-12 bg-navy-800 rounded-lg flex items-center justify-center"><svg class="w-6 h-6 text-navy-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg></div></td> <td class="px-6 py-4"><div class="flex flex-col"><span class="text-sm font-medium text-white">${escape_html(row.title)}</span> <span class="text-xs text-navy-500">${escape_html(row.slug)}</span></div></td> <td class="px-6 py-4">`);
          if (row.accent === "gold") {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`<span class="px-2 py-1 text-xs bg-yellow-500/20 text-yellow-400 rounded-full">Altın</span>`);
          } else if (row.accent === "bronze") {
            $$renderer4.push("<!--[1-->");
            $$renderer4.push(`<span class="px-2 py-1 text-xs bg-orange-500/20 text-orange-400 rounded-full">Bronz</span>`);
          } else {
            $$renderer4.push("<!--[!-->");
            $$renderer4.push(`<span class="text-navy-500">-</span>`);
          }
          $$renderer4.push(`<!--]--></td> <td class="px-6 py-4">`);
          if (row.status === "ACTIVE") {
            $$renderer4.push("<!--[-->");
            Badge($$renderer4, {
              variant: "success",
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Aktif`);
              }
            });
          } else if (row.status === "DRAFT") {
            $$renderer4.push("<!--[1-->");
            Badge($$renderer4, {
              variant: "warning",
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Taslak`);
              }
            });
          } else {
            $$renderer4.push("<!--[!-->");
            Badge($$renderer4, {
              variant: "neutral",
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Arşiv`);
              }
            });
          }
          $$renderer4.push(`<!--]--></td> <td class="px-6 py-4 text-sm text-navy-400">${escape_html(formatDateRange(row.start_at, row.end_at))}</td> <td class="px-6 py-4 text-right"><div class="flex items-center justify-end gap-1"><button class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800" title="Düzenle"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></button> <button class="p-1.5 rounded-lg text-navy-400 hover:text-red-400 hover:bg-navy-800" title="Sil"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div></td>`);
        };
        DataTable($$renderer3, {
          columns,
          data: filteredData(),
          loading,
          emptyMessage: "Koleksiyon bulunamadı",
          children
        });
      }
      $$renderer3.push(`<!----></div> `);
      {
        let children = function($$renderer4) {
          $$renderer4.push(`<form class="space-y-4"><input type="hidden" name="id"${attr("value", editingCollection?.id || "")}/> <div class="grid grid-cols-2 gap-4"><div><label class="block text-sm font-medium text-navy-300 mb-1">Başlık *</label> <input name="title" type="text"${attr("value", formData.title)} required="" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div> <div><label class="block text-sm font-medium text-navy-300 mb-1">Slug *</label> <input name="slug" type="text"${attr("value", formData.slug)} required="" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div></div> <div><label class="block text-sm font-medium text-navy-300 mb-1">Alt Başlık</label> <input name="subtitle" type="text"${attr("value", formData.subtitle)} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div> <div><label class="block text-sm font-medium text-navy-300 mb-1">Açıklama</label> <textarea name="description" rows="2" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none">`);
          const $$body = escape_html(formData.description);
          if ($$body) {
            $$renderer4.push(`${$$body}`);
          }
          $$renderer4.push(`</textarea></div> <div><label class="block text-sm font-medium text-navy-300 mb-1">Hero Metni</label> <textarea name="hero_text" rows="2" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none">`);
          const $$body_1 = escape_html(formData.hero_text);
          if ($$body_1) {
            $$renderer4.push(`${$$body_1}`);
          }
          $$renderer4.push(`</textarea></div> <div class="grid grid-cols-2 gap-4"><div><label class="block text-sm font-medium text-navy-300 mb-1">Akcent</label> `);
          $$renderer4.select(
            {
              name: "accent",
              value: formData.accent,
              class: "w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"
            },
            ($$renderer5) => {
              $$renderer5.option({ value: "" }, ($$renderer6) => {
                $$renderer6.push(`Seçiniz`);
              });
              $$renderer5.option({ value: "gold" }, ($$renderer6) => {
                $$renderer6.push(`Altın`);
              });
              $$renderer5.option({ value: "bronze" }, ($$renderer6) => {
                $$renderer6.push(`Bronz`);
              });
            }
          );
          $$renderer4.push(`</div> <div><label class="block text-sm font-medium text-navy-300 mb-1">Durum</label> `);
          $$renderer4.select(
            {
              name: "status",
              value: formData.status,
              class: "w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"
            },
            ($$renderer5) => {
              $$renderer5.option({ value: "DRAFT" }, ($$renderer6) => {
                $$renderer6.push(`Taslak`);
              });
              $$renderer5.option({ value: "ACTIVE" }, ($$renderer6) => {
                $$renderer6.push(`Aktif`);
              });
              $$renderer5.option({ value: "ARCHIVED" }, ($$renderer6) => {
                $$renderer6.push(`Arşiv`);
              });
            }
          );
          $$renderer4.push(`</div></div> <div class="grid grid-cols-2 gap-4"><div><label class="block text-sm font-medium text-navy-300 mb-1">Başlangıç</label> <input name="start_at" type="datetime-local"${attr("value", formData.start_at)} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div> <div><label class="block text-sm font-medium text-navy-300 mb-1">Bitiş</label> <input name="end_at" type="datetime-local"${attr("value", formData.end_at)} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div></div> <div class="flex justify-end gap-3 pt-4">`);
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
              $$renderer5.push(`<!---->${escape_html(editingCollection ? "Güncelle" : "Kaydet")}`);
            }
          });
          $$renderer4.push(`<!----></div></form>`);
        };
        Modal($$renderer3, {
          title: editingCollection ? "Koleksiyon Düzenle" : "Yeni Koleksiyon",
          size: "lg",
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
      ConfirmDialog($$renderer3, {
        title: "Koleksiyon Sil",
        message: "Bu koleksiyonu silmek istediğinizden emin misiniz?",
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
