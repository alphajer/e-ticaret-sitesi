import { d as derived, b as attr, c as escape_html } from "../../../../chunks/index2.js";
import "@sveltejs/kit/internal";
import "../../../../chunks/exports.js";
import "../../../../chunks/utils.js";
import "@sveltejs/kit/internal/server";
import "../../../../chunks/root.js";
import "../../../../chunks/state.svelte.js";
import { F as FilterBar, D as DataTable } from "../../../../chunks/FilterBar.js";
import { M as Modal, B as Button } from "../../../../chunks/Button.js";
import { B as Badge } from "../../../../chunks/Badge.js";
import { C as ConfirmDialog } from "../../../../chunks/ConfirmDialog.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let categories = derived(() => data.categories);
    let loading = false;
    let searchQuery = "";
    let showModal = false;
    let showDeleteDialog = false;
    let editingCategory = null;
    let saving = false;
    let formData = {
      name: "",
      slug: "",
      description: "",
      icon_key: "",
      display_order: 0,
      status: "ACTIVE"
    };
    let deletingId = "";
    const columns = [
      { key: "icon_key", label: "İkon", width: "80px" },
      { key: "name", label: "Ad", sortable: true },
      { key: "slug", label: "Slug", sortable: true },
      {
        key: "display_order",
        label: "Sıra",
        sortable: true,
        width: "100px"
      },
      { key: "status", label: "Durum", width: "120px" },
      { key: "actions", label: "", width: "150px" }
    ];
    function filteredData() {
      if (!searchQuery) return categories();
      const query = searchQuery.toLowerCase();
      return categories().filter((c) => c.name.toLowerCase().includes(query) || c.slug.toLowerCase().includes(query));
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
      } catch (error) {
        console.error("Error deleting category:", error);
        alert("Silme sırasında hata oluştu");
      }
    }
    function openAddModal() {
      editingCategory = null;
      formData = {
        name: "",
        slug: "",
        description: "",
        icon_key: "",
        display_order: 0,
        status: "ACTIVE"
      };
      showModal = true;
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<div class="space-y-6"><div class="flex items-center justify-between"><div><h1 class="text-2xl font-bold text-white">Kategoriler</h1> <p class="text-navy-400 mt-1">Ürün kategorilerini yönetin</p></div></div> `);
      {
        let actions = function($$renderer4) {
          Button($$renderer4, {
            onclick: openAddModal,
            children: ($$renderer5) => {
              $$renderer5.push(`<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg> Yeni Kategori`);
            }
          });
        };
        FilterBar($$renderer3, {
          onSearch: (q) => searchQuery = q,
          searchPlaceholder: "Kategori ara...",
          actions
        });
      }
      $$renderer3.push(`<!----> `);
      {
        let children = function($$renderer4, { row }) {
          $$renderer4.push(`<td class="px-6 py-4 whitespace-nowrap">`);
          if (row.icon_key) {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`<div class="w-8 h-8 rounded-lg bg-navy-800 flex items-center justify-center text-navy-300"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"${attr("d", row.icon_key)}></path></svg></div>`);
          } else {
            $$renderer4.push("<!--[!-->");
            $$renderer4.push(`<div class="w-8 h-8 rounded-lg bg-navy-800 flex items-center justify-center"><svg class="w-4 h-4 text-navy-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path></svg></div>`);
          }
          $$renderer4.push(`<!--]--></td> <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">${escape_html(row.name)}</td> <td class="px-6 py-4 whitespace-nowrap text-sm text-navy-400">${escape_html(row.slug)}</td> <td class="px-6 py-4 whitespace-nowrap text-sm text-navy-400">${escape_html(row.display_order)}</td> <td class="px-6 py-4 whitespace-nowrap">`);
          if (row.status === "ACTIVE") {
            $$renderer4.push("<!--[-->");
            Badge($$renderer4, {
              variant: "success",
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Aktif`);
              }
            });
          } else {
            $$renderer4.push("<!--[!-->");
            Badge($$renderer4, {
              variant: "danger",
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Pasif`);
              }
            });
          }
          $$renderer4.push(`<!--]--></td> <td class="px-6 py-4 whitespace-nowrap text-right"><div class="flex items-center justify-end gap-2"><button class="p-2 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800 transition-colors" title="Düzenle"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></button> <button class="p-2 rounded-lg text-navy-400 hover:text-red-400 hover:bg-navy-800 transition-colors" title="Sil"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div></td>`);
        };
        DataTable($$renderer3, {
          columns,
          data: filteredData(),
          loading,
          emptyMessage: "Kategori bulunamadı",
          children
        });
      }
      $$renderer3.push(`<!----></div> `);
      {
        let children = function($$renderer4) {
          $$renderer4.push(`<form class="space-y-4"><input type="hidden" name="id"${attr("value", editingCategory?.id || "")}/> <div><label for="name" class="block text-sm font-medium text-navy-300 mb-1">Ad *</label> <input id="name" name="name" type="text"${attr("value", formData.name)} required="" maxlength="191" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white placeholder-navy-500 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400" placeholder="Kategori adı"/></div> <div><label for="slug" class="block text-sm font-medium text-navy-300 mb-1">Slug *</label> <input id="slug" name="slug" type="text"${attr("value", formData.slug)} required="" pattern="[a-z0-9-]+" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white placeholder-navy-500 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400" placeholder="kategori-slug"/> <p class="mt-1 text-xs text-navy-500">Sadece küçük harf, rakam ve tire kullanın</p></div> <div><label for="description" class="block text-sm font-medium text-navy-300 mb-1">Açıklama</label> <textarea id="description" name="description" rows="3" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white placeholder-navy-500 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 resize-none" placeholder="Kategori açıklaması">`);
          const $$body = escape_html(formData.description);
          if ($$body) {
            $$renderer4.push(`${$$body}`);
          }
          $$renderer4.push(`</textarea></div> <div class="grid grid-cols-2 gap-4"><div><label for="icon_key" class="block text-sm font-medium text-navy-300 mb-1">İkon</label> `);
          $$renderer4.select(
            {
              id: "icon_key",
              name: "icon_key",
              value: formData.icon_key,
              class: "w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400"
            },
            ($$renderer5) => {
              $$renderer5.option({ value: "" }, ($$renderer6) => {
                $$renderer6.push(`Seçiniz`);
              });
              $$renderer5.option({ value: "M4 6h16M4 10h16M4 14h16M4 18h16" }, ($$renderer6) => {
                $$renderer6.push(`Liste`);
              });
              $$renderer5.option(
                {
                  value: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                },
                ($$renderer6) => {
                  $$renderer6.push(`Kutu`);
                }
              );
              $$renderer5.option(
                {
                  value: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                },
                ($$renderer6) => {
                  $$renderer6.push(`Kullanıcı`);
                }
              );
              $$renderer5.option(
                {
                  value: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                },
                ($$renderer6) => {
                  $$renderer6.push(`Ev`);
                }
              );
            }
          );
          $$renderer4.push(`</div> <div><label for="display_order" class="block text-sm font-medium text-navy-300 mb-1">Sıra</label> <input id="display_order" name="display_order" type="number"${attr("value", formData.display_order)} min="0" max="999" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400"/></div></div> <div><label class="block text-sm font-medium text-navy-300 mb-2">Durum</label> <div class="flex gap-4"><label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="status" value="ACTIVE"${attr("checked", formData.status === "ACTIVE", true)} class="w-4 h-4 text-gold-500 bg-navy-950 border-navy-600 focus:ring-gold-500"/> <span class="text-sm text-white">Aktif</span></label> <label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="status" value="PASSIVE"${attr("checked", formData.status === "PASSIVE", true)} class="w-4 h-4 text-gold-500 bg-navy-950 border-navy-600 focus:ring-gold-500"/> <span class="text-sm text-white">Pasif</span></label></div></div> <div class="flex justify-end gap-3 pt-4">`);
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
              $$renderer5.push(`<!---->${escape_html(editingCategory ? "Güncelle" : "Kaydet")}`);
            }
          });
          $$renderer4.push(`<!----></div></form>`);
        };
        Modal($$renderer3, {
          title: editingCategory ? "Kategori Düzenle" : "Yeni Kategori",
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
      ConfirmDialog($$renderer3, {
        title: "Kategori Sil",
        message: "Bu kategoriyi silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.",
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
