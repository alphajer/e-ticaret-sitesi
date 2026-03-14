import { d as derived, b as attr, c as escape_html, a as attr_class, a4 as clsx } from "../../../../chunks/index2.js";
import { F as FilterBar, D as DataTable } from "../../../../chunks/FilterBar.js";
import { M as Modal, B as Button } from "../../../../chunks/Button.js";
import { B as Badge } from "../../../../chunks/Badge.js";
import { C as ConfirmDialog } from "../../../../chunks/ConfirmDialog.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let products = derived(() => data.products);
    let loading = false;
    let searchQuery = "";
    let statusFilter = "";
    let showProductModal = false;
    let showVariantModal = false;
    let showMediaModal = false;
    let showDeleteDialog = false;
    let saving = false;
    let deletingId = "";
    let productForm = {
      title: "",
      slug: "",
      short_description: "",
      description: "",
      base_price: 0,
      currency_code: "TRY",
      badge_label: "",
      is_new: false,
      is_featured_global: false,
      status: "DRAFT"
    };
    let variantForm = {
      sku: "",
      size: "",
      color: "",
      stock: 0,
      price_override: null,
      status: "ACTIVE",
      is_default: false
    };
    let mediaForm = {
      media_type: "MAIN",
      url: "",
      alt_text: "",
      is_primary: false,
      display_order: 0
    };
    const columns = [
      { key: "image", label: "", width: "80px" },
      { key: "title", label: "Ürün", sortable: true },
      {
        key: "base_price",
        label: "Fiyat",
        sortable: true,
        width: "120px"
      },
      { key: "categories", label: "Kategoriler", width: "150px" },
      { key: "variants", label: "Varyant", width: "80px" },
      { key: "stock", label: "Stok", width: "80px" },
      { key: "status", label: "Durum", width: "100px" },
      { key: "actions", label: "", width: "180px" }
    ];
    function filteredData() {
      let result = products();
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        result = result.filter((p) => p.title.toLowerCase().includes(query) || p.slug.toLowerCase().includes(query));
      }
      return result;
    }
    function formatCurrency(amount, currency) {
      return new Intl.NumberFormat("tr-TR", { style: "currency", currency }).format(amount);
    }
    async function handleDelete() {
      try {
        const formData = new FormData();
        formData.append("id", deletingId);
        const response = await fetch("?/delete", { method: "POST", body: formData });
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
      $$renderer3.push(`<div class="space-y-6"><div class="flex items-center justify-between"><div><h1 class="text-2xl font-bold text-white">Ürünler</h1> <p class="text-navy-400 mt-1">Ürünleri yönetin</p></div></div> `);
      {
        let actions = function($$renderer4) {
          $$renderer4.push(`<a href="/admin/products/new">`);
          Button($$renderer4, {
            children: ($$renderer5) => {
              $$renderer5.push(`<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg> Yeni Ürün`);
            }
          });
          $$renderer4.push(`<!----></a>`);
        };
        FilterBar($$renderer3, {
          onSearch: (q) => searchQuery = q,
          searchPlaceholder: "Ürün ara...",
          actions,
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
          $$renderer4.push(`<td class="px-6 py-4 whitespace-nowrap">`);
          if (row.primary_image) {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`<img${attr("src", row.primary_image)}${attr("alt", row.title)} class="w-12 h-12 object-cover rounded-lg"/>`);
          } else {
            $$renderer4.push("<!--[!-->");
            $$renderer4.push(`<div class="w-12 h-12 bg-navy-800 rounded-lg flex items-center justify-center"><svg class="w-6 h-6 text-navy-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg></div>`);
          }
          $$renderer4.push(`<!--]--></td> <td class="px-6 py-4"><div class="flex flex-col"><span class="text-sm font-medium text-white">${escape_html(row.title)}</span> <span class="text-xs text-navy-500">${escape_html(row.slug)}</span> <div class="flex gap-1 mt-1">`);
          if (row.is_new) {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`<span class="px-1.5 py-0.5 text-[10px] bg-blue-500/20 text-blue-400 rounded">Yeni</span>`);
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          if (row.is_featured_global) {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`<span class="px-1.5 py-0.5 text-[10px] bg-gold-500/20 text-gold-400 rounded">Öne Çıkan</span>`);
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--></div></div></td> <td class="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">${escape_html(formatCurrency(row.base_price, row.currency_code))}</td> <td class="px-6 py-4 whitespace-nowrap text-sm text-navy-400">${escape_html(row.primary_categories || "-")}</td> <td class="px-6 py-4 whitespace-nowrap text-sm text-navy-400">${escape_html(row.variant_count)}</td> <td class="px-6 py-4 whitespace-nowrap text-sm"><span${attr_class(clsx(row.total_stock > 0 ? "text-green-400" : "text-red-400"))}>${escape_html(row.total_stock || 0)}</span></td> <td class="px-6 py-4 whitespace-nowrap">`);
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
          $$renderer4.push(`<!--]--></td> <td class="px-6 py-4 whitespace-nowrap text-right"><div class="flex items-center justify-end gap-1"><button class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800" title="Varyantlar"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg></button> <button class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800" title="Medyalar"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg></button> <a${attr("href", "/admin/products/" + row.id)} class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800" title="Düzenle"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></a> <button class="p-1.5 rounded-lg text-navy-400 hover:text-red-400 hover:bg-navy-800" title="Sil"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div></td>`);
        };
        DataTable($$renderer3, {
          columns,
          data: filteredData(),
          loading,
          emptyMessage: "Ürün bulunamadı",
          children
        });
      }
      $$renderer3.push(`<!----></div> `);
      {
        let children = function($$renderer4) {
          $$renderer4.push(`<form class="space-y-4"><input type="hidden" name="id"${attr("value", "")}/> <div class="grid grid-cols-2 gap-4"><div><label class="block text-sm font-medium text-navy-300 mb-1">Ürün Adı *</label> <input name="title" type="text"${attr("value", productForm.title)} required="" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="Ürün adı"/></div> <div><label class="block text-sm font-medium text-navy-300 mb-1">Slug *</label> <input name="slug" type="text"${attr("value", productForm.slug)} required="" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div></div> <div><label class="block text-sm font-medium text-navy-300 mb-1">Kısa Açıklama</label> <input name="short_description" type="text"${attr("value", productForm.short_description)} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="Kısa açıklama"/></div> <div><label class="block text-sm font-medium text-navy-300 mb-1">Açıklama</label> <textarea name="description" rows="4" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none" placeholder="Ürün açıklaması">`);
          const $$body = escape_html(productForm.description);
          if ($$body) {
            $$renderer4.push(`${$$body}`);
          }
          $$renderer4.push(`</textarea></div> <div class="grid grid-cols-3 gap-4"><div><label class="block text-sm font-medium text-navy-300 mb-1">Fiyat *</label> <input name="base_price" type="number" step="0.01"${attr("value", productForm.base_price)} required="" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div> <div><label class="block text-sm font-medium text-navy-300 mb-1">Para Birimi</label> `);
          $$renderer4.select(
            {
              name: "currency_code",
              value: productForm.currency_code,
              class: "w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"
            },
            ($$renderer5) => {
              $$renderer5.option({ value: "TRY" }, ($$renderer6) => {
                $$renderer6.push(`TRY`);
              });
              $$renderer5.option({ value: "USD" }, ($$renderer6) => {
                $$renderer6.push(`USD`);
              });
              $$renderer5.option({ value: "EUR" }, ($$renderer6) => {
                $$renderer6.push(`EUR`);
              });
            }
          );
          $$renderer4.push(`</div> <div><label class="block text-sm font-medium text-navy-300 mb-1">Etiket</label> <input name="badge_label" type="text"${attr("value", productForm.badge_label)} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="Satış, Yeni vb."/></div></div> <div class="flex gap-6"><label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" name="is_new"${attr("checked", productForm.is_new, true)} class="w-4 h-4 rounded bg-navy-950 border-navy-600 text-gold-500"/> <span class="text-sm text-white">Yeni Ürün</span></label> <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" name="is_featured_global"${attr("checked", productForm.is_featured_global, true)} class="w-4 h-4 rounded bg-navy-950 border-navy-600 text-gold-500"/> <span class="text-sm text-white">Öne Çıkan</span></label></div> <div><label class="block text-sm font-medium text-navy-300 mb-2">Durum</label> <div class="flex gap-4"><label class="flex items-center gap-2"><input type="radio" name="status" value="DRAFT"${attr("checked", productForm.status === "DRAFT", true)} class="text-gold-500"/> <span class="text-sm text-white">Taslak</span></label> <label class="flex items-center gap-2"><input type="radio" name="status" value="ACTIVE"${attr("checked", productForm.status === "ACTIVE", true)} class="text-gold-500"/> <span class="text-sm text-white">Aktif</span></label> <label class="flex items-center gap-2"><input type="radio" name="status" value="ARCHIVED"${attr("checked", productForm.status === "ARCHIVED", true)} class="text-gold-500"/> <span class="text-sm text-white">Arşiv</span></label></div></div> <div class="flex justify-end gap-3 pt-4">`);
          Button($$renderer4, {
            variant: "secondary",
            onclick: () => showProductModal = false,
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
              $$renderer5.push(`<!---->${escape_html("Kaydet")}`);
            }
          });
          $$renderer4.push(`<!----></div></form>`);
        };
        Modal($$renderer3, {
          title: "Yeni Ürün",
          size: "lg",
          onClose: () => showProductModal = false,
          get open() {
            return showProductModal;
          },
          set open($$value) {
            showProductModal = $$value;
            $$settled = false;
          },
          children,
          $$slots: { default: true }
        });
      }
      $$renderer3.push(`<!----> `);
      {
        let children = function($$renderer4) {
          $$renderer4.push(`<form class="space-y-4"><input type="hidden" name="id"${attr("value", "")}/> <div><label class="block text-sm font-medium text-navy-300 mb-1">SKU *</label> <input name="sku" type="text"${attr("value", variantForm.sku)} required="" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="SKU-001"/></div> <div class="grid grid-cols-2 gap-4"><div><label class="block text-sm font-medium text-navy-300 mb-1">Beden</label> <input name="size" type="text"${attr("value", variantForm.size)} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="S, M, L"/></div> <div><label class="block text-sm font-medium text-navy-300 mb-1">Renk</label> <input name="color" type="text"${attr("value", variantForm.color)} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="Siyah, Beyaz"/></div></div> <div class="grid grid-cols-2 gap-4"><div><label class="block text-sm font-medium text-navy-300 mb-1">Stok</label> <input name="stock" type="number"${attr("value", variantForm.stock)} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div> <div><label class="block text-sm font-medium text-navy-300 mb-1">Fiyat Farkı</label> <input name="price_override" type="number" step="0.01"${attr("value", variantForm.price_override)} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="Opsiyonel"/></div></div> <div class="flex gap-6"><label class="flex items-center gap-2"><input type="radio" name="status" value="ACTIVE"${attr("checked", variantForm.status === "ACTIVE", true)} class="text-gold-500"/> <span class="text-sm text-white">Aktif</span></label> <label class="flex items-center gap-2"><input type="radio" name="status" value="PASSIVE"${attr("checked", variantForm.status === "PASSIVE", true)} class="text-gold-500"/> <span class="text-sm text-white">Pasif</span></label> <label class="flex items-center gap-2"><input type="checkbox" name="is_default"${attr("checked", variantForm.is_default, true)} class="w-4 h-4 rounded bg-navy-950 border-navy-600 text-gold-500"/> <span class="text-sm text-white">Varsayılan</span></label></div> <div class="flex justify-end gap-3 pt-4">`);
          Button($$renderer4, {
            variant: "secondary",
            onclick: () => showVariantModal = false,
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
              $$renderer5.push(`<!---->${escape_html("Kaydet")}`);
            }
          });
          $$renderer4.push(`<!----></div></form>`);
        };
        Modal($$renderer3, {
          title: "Yeni Varyant",
          size: "md",
          onClose: () => showVariantModal = false,
          get open() {
            return showVariantModal;
          },
          set open($$value) {
            showVariantModal = $$value;
            $$settled = false;
          },
          children,
          $$slots: { default: true }
        });
      }
      $$renderer3.push(`<!----> `);
      {
        let children = function($$renderer4) {
          $$renderer4.push(`<form class="space-y-4"><input type="hidden" name="id"${attr("value", "")}/> <div><label class="block text-sm font-medium text-navy-300 mb-1">Medya Tipi</label> `);
          $$renderer4.select(
            {
              name: "media_type",
              value: mediaForm.media_type,
              class: "w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"
            },
            ($$renderer5) => {
              $$renderer5.option({ value: "MAIN" }, ($$renderer6) => {
                $$renderer6.push(`Ana Görsel`);
              });
              $$renderer5.option({ value: "HOVER" }, ($$renderer6) => {
                $$renderer6.push(`Hover Görsel`);
              });
              $$renderer5.option({ value: "GALLERY" }, ($$renderer6) => {
                $$renderer6.push(`Galeri`);
              });
              $$renderer5.option({ value: "THUMB" }, ($$renderer6) => {
                $$renderer6.push(`Thumbnail`);
              });
            }
          );
          $$renderer4.push(`</div> <div><label class="block text-sm font-medium text-navy-300 mb-1">URL *</label> <input name="url" type="text"${attr("value", mediaForm.url)} required="" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="https://..."/></div> <div><label class="block text-sm font-medium text-navy-300 mb-1">Alt Text</label> <input name="alt_text" type="text"${attr("value", mediaForm.alt_text)} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div> <div class="grid grid-cols-2 gap-4"><label class="flex items-center gap-2"><input type="checkbox" name="is_primary"${attr("checked", mediaForm.is_primary, true)} class="w-4 h-4 rounded bg-navy-950 border-navy-600 text-gold-500"/> <span class="text-sm text-white">Primary</span></label> <div><label class="block text-sm font-medium text-navy-300 mb-1">Sıra</label> <input name="display_order" type="number"${attr("value", mediaForm.display_order)} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div></div> <div class="flex justify-end gap-3 pt-4">`);
          Button($$renderer4, {
            variant: "secondary",
            onclick: () => showMediaModal = false,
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
              $$renderer5.push(`<!---->${escape_html("Kaydet")}`);
            }
          });
          $$renderer4.push(`<!----></div></form>`);
        };
        Modal($$renderer3, {
          title: "Yeni Medya",
          size: "md",
          onClose: () => showMediaModal = false,
          get open() {
            return showMediaModal;
          },
          set open($$value) {
            showMediaModal = $$value;
            $$settled = false;
          },
          children,
          $$slots: { default: true }
        });
      }
      $$renderer3.push(`<!----> `);
      ConfirmDialog($$renderer3, {
        title: "Ürün Sil",
        message: "Bu ürünü silmek istediğinizden emin misiniz?",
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
