import { c as escape_html, b as attr, e as ensure_array_like } from "../../../../../chunks/index2.js";
import { B as Button, M as Modal } from "../../../../../chunks/Button.js";
import { C as ConfirmDialog } from "../../../../../chunks/ConfirmDialog.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let showModal = false;
    let showDelete = false;
    let editing = null;
    let deletingId = "";
    function openAdd() {
      editing = null;
      showModal = true;
    }
    async function remove() {
      const body = new FormData();
      body.append("id", deletingId);
      const res = await fetch("?/deleteItem", { method: "POST", body });
      if (res.ok) window.location.reload();
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<div class="space-y-6"><div class="flex items-center justify-between"><div><h1 class="text-2xl font-bold text-white">${escape_html(data.section.section_key)}</h1> <p class="text-navy-400 mt-1">${escape_html(data.section.section_type)}</p></div> <a class="text-gold-400 hover:text-gold-300" href="/admin/home-sections">Back</a></div> <form method="POST" action="?/saveSection" class="bg-navy-900 rounded-xl border border-navy-800 p-5 space-y-4"><div class="grid grid-cols-2 gap-4"><div><label for="hsd-title" class="block text-sm text-navy-300 mb-1">Title</label> <input id="hsd-title" name="title" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"${attr("value", data.section.title || "")}/></div> <div><label for="hsd-subtitle" class="block text-sm text-navy-300 mb-1">Subtitle</label> <input id="hsd-subtitle" name="subtitle" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"${attr("value", data.section.subtitle || "")}/></div></div> <div class="grid grid-cols-4 gap-4"><div><label for="hsd-order" class="block text-sm text-navy-300 mb-1">Order</label> <input id="hsd-order" type="number" name="display_order" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"${attr("value", data.section.display_order)}/></div> <div><label for="hsd-status" class="block text-sm text-navy-300 mb-1">Status</label> <select id="hsd-status" name="status" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
      $$renderer3.option({ value: "ACTIVE", selected: data.section.status === "ACTIVE" }, ($$renderer4) => {
        $$renderer4.push(`ACTIVE`);
      });
      $$renderer3.option(
        {
          value: "PASSIVE",
          selected: data.section.status === "PASSIVE"
        },
        ($$renderer4) => {
          $$renderer4.push(`PASSIVE`);
        }
      );
      $$renderer3.push(`</select></div> <div><label for="hsd-start" class="block text-sm text-navy-300 mb-1">Starts</label> <input id="hsd-start" type="datetime-local" name="starts_at" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"${attr("value", data.section.starts_at ? data.section.starts_at.slice(0, 16) : "")}/></div> <div><label for="hsd-end" class="block text-sm text-navy-300 mb-1">Ends</label> <input id="hsd-end" type="datetime-local" name="ends_at" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"${attr("value", data.section.ends_at ? data.section.ends_at.slice(0, 16) : "")}/></div></div> <div><label for="hsd-config" class="block text-sm text-navy-300 mb-1">Config JSON</label> <textarea id="hsd-config" name="config_json" rows="4" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none">`);
      const $$body = escape_html(data.section.config_json || "{}");
      if ($$body) {
        $$renderer3.push(`${$$body}`);
      }
      $$renderer3.push(`</textarea></div> <div class="flex justify-end">`);
      Button($$renderer3, {
        type: "submit",
        children: ($$renderer4) => {
          $$renderer4.push(`<!---->Save Section`);
        }
      });
      $$renderer3.push(`<!----></div></form> <div class="bg-navy-900 rounded-xl border border-navy-800 p-5 space-y-4"><div class="flex items-center justify-between"><h2 class="text-lg font-semibold text-white">Items</h2> `);
      Button($$renderer3, {
        onclick: openAdd,
        children: ($$renderer4) => {
          $$renderer4.push(`<!---->Add Item`);
        }
      });
      $$renderer3.push(`<!----></div> <div class="overflow-x-auto"><table class="w-full"><thead class="bg-navy-800/50"><tr><th class="px-4 py-2 text-left text-xs text-navy-300">Order</th><th class="px-4 py-2 text-left text-xs text-navy-300">Type</th><th class="px-4 py-2 text-left text-xs text-navy-300">Title</th><th class="px-4 py-2 text-left text-xs text-navy-300">Status</th><th class="px-4 py-2 text-right text-xs text-navy-300">Actions</th></tr></thead><tbody class="divide-y divide-navy-800">`);
      const each_array = ensure_array_like(data.items);
      if (each_array.length !== 0) {
        $$renderer3.push("<!--[-->");
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let row = each_array[$$index];
          $$renderer3.push(`<tr><td class="px-4 py-3 text-sm text-white">${escape_html(row.display_order)}</td><td class="px-4 py-3 text-sm text-navy-300">${escape_html(row.item_type)}</td><td class="px-4 py-3 text-sm text-white">${escape_html(row.title || "-")}</td><td class="px-4 py-3 text-sm text-navy-300">${escape_html(row.status)}</td><td class="px-4 py-3 text-right"><div class="flex items-center justify-end gap-1"><button class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800">Edit</button> <button class="p-1.5 rounded-lg text-navy-400 hover:text-red-400 hover:bg-navy-800">Delete</button></div></td></tr>`);
        }
      } else {
        $$renderer3.push("<!--[!-->");
        $$renderer3.push(`<tr><td colspan="5" class="px-4 py-6 text-center text-navy-400">No items</td></tr>`);
      }
      $$renderer3.push(`<!--]--></tbody></table></div></div></div> `);
      {
        let children = function($$renderer4) {
          $$renderer4.push(`<form method="POST" action="?/saveItem" class="space-y-4"><input type="hidden" name="id"${attr("value", editing?.id || "")}/> <div class="grid grid-cols-3 gap-4"><div><label for="hi-type" class="block text-sm text-navy-300 mb-1">Type</label> <select id="hi-type" name="item_type" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
          $$renderer4.option({ value: "SLIDE", selected: editing?.item_type === "SLIDE" }, ($$renderer5) => {
            $$renderer5.push(`SLIDE`);
          });
          $$renderer4.option({ value: "LINK", selected: editing?.item_type === "LINK" }, ($$renderer5) => {
            $$renderer5.push(`LINK`);
          });
          $$renderer4.option({ value: "PRODUCT", selected: editing?.item_type === "PRODUCT" }, ($$renderer5) => {
            $$renderer5.push(`PRODUCT`);
          });
          $$renderer4.option(
            {
              value: "COLLECTION",
              selected: editing?.item_type === "COLLECTION"
            },
            ($$renderer5) => {
              $$renderer5.push(`COLLECTION`);
            }
          );
          $$renderer4.option(
            {
              value: "CATEGORY",
              selected: editing?.item_type === "CATEGORY"
            },
            ($$renderer5) => {
              $$renderer5.push(`CATEGORY`);
            }
          );
          $$renderer4.option({ value: "BANNER", selected: editing?.item_type === "BANNER" }, ($$renderer5) => {
            $$renderer5.push(`BANNER`);
          });
          $$renderer4.push(`</select></div> <div><label for="hi-status" class="block text-sm text-navy-300 mb-1">Status</label> <select id="hi-status" name="status" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
          $$renderer4.option({ value: "ACTIVE", selected: editing?.status === "ACTIVE" }, ($$renderer5) => {
            $$renderer5.push(`ACTIVE`);
          });
          $$renderer4.option({ value: "PASSIVE", selected: editing?.status === "PASSIVE" }, ($$renderer5) => {
            $$renderer5.push(`PASSIVE`);
          });
          $$renderer4.push(`</select></div> <div><label for="hi-order" class="block text-sm text-navy-300 mb-1">Order</label> <input id="hi-order" type="number" name="display_order" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"${attr("value", editing?.display_order || 0)}/></div></div> <div class="grid grid-cols-3 gap-4"><div><label for="hi-product" class="block text-sm text-navy-300 mb-1">Product Ref</label> <select id="hi-product" name="ref_product_id" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
          $$renderer4.option({ value: "" }, ($$renderer5) => {
            $$renderer5.push(`-`);
          });
          $$renderer4.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(data.products);
          for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
            let p = each_array_1[$$index_1];
            $$renderer4.option({ value: p.id, selected: editing?.ref_product_id === p.id }, ($$renderer5) => {
              $$renderer5.push(`${escape_html(p.title)}`);
            });
          }
          $$renderer4.push(`<!--]--></select></div> <div><label for="hi-collection" class="block text-sm text-navy-300 mb-1">Collection Ref</label> <select id="hi-collection" name="ref_collection_id" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
          $$renderer4.option({ value: "" }, ($$renderer5) => {
            $$renderer5.push(`-`);
          });
          $$renderer4.push(`<!--[-->`);
          const each_array_2 = ensure_array_like(data.collections);
          for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
            let c = each_array_2[$$index_2];
            $$renderer4.option({ value: c.id, selected: editing?.ref_collection_id === c.id }, ($$renderer5) => {
              $$renderer5.push(`${escape_html(c.title)}`);
            });
          }
          $$renderer4.push(`<!--]--></select></div> <div><label for="hi-category" class="block text-sm text-navy-300 mb-1">Category Ref</label> <select id="hi-category" name="ref_category_id" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
          $$renderer4.option({ value: "" }, ($$renderer5) => {
            $$renderer5.push(`-`);
          });
          $$renderer4.push(`<!--[-->`);
          const each_array_3 = ensure_array_like(data.categories);
          for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
            let c = each_array_3[$$index_3];
            $$renderer4.option({ value: c.id, selected: editing?.ref_category_id === c.id }, ($$renderer5) => {
              $$renderer5.push(`${escape_html(c.name)}`);
            });
          }
          $$renderer4.push(`<!--]--></select></div></div> <div class="grid grid-cols-2 gap-4"><div><label for="hi-title" class="block text-sm text-navy-300 mb-1">Title</label> <input id="hi-title" name="title" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"${attr("value", editing?.title || "")}/></div> <div><label for="hi-subtitle" class="block text-sm text-navy-300 mb-1">Subtitle</label> <input id="hi-subtitle" name="subtitle" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"${attr("value", editing?.subtitle || "")}/></div></div> <div><label for="hi-desc" class="block text-sm text-navy-300 mb-1">Description</label> <textarea id="hi-desc" name="description" rows="2" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none">`);
          const $$body_1 = escape_html(editing?.description || "");
          if ($$body_1) {
            $$renderer4.push(`${$$body_1}`);
          }
          $$renderer4.push(`</textarea></div> <div class="grid grid-cols-2 gap-4"><div><label for="hi-image" class="block text-sm text-navy-300 mb-1">Image URL</label> <input id="hi-image" name="image_url" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"${attr("value", editing?.image_url || "")}/></div> <div><label for="hi-badge" class="block text-sm text-navy-300 mb-1">Badge</label> <input id="hi-badge" name="badge_label" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"${attr("value", editing?.badge_label || "")}/></div></div> <div class="grid grid-cols-2 gap-4"><div><label for="hi-cta-label" class="block text-sm text-navy-300 mb-1">CTA Label</label> <input id="hi-cta-label" name="cta_label" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"${attr("value", editing?.cta_label || "")}/></div> <div><label for="hi-cta-url" class="block text-sm text-navy-300 mb-1">CTA URL</label> <input id="hi-cta-url" name="cta_url" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"${attr("value", editing?.cta_url || "")}/></div></div> <div><label for="hi-config" class="block text-sm text-navy-300 mb-1">Config JSON</label> <textarea id="hi-config" name="config_json" rows="3" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none">`);
          const $$body_2 = escape_html(editing?.config_json || "{}");
          if ($$body_2) {
            $$renderer4.push(`${$$body_2}`);
          }
          $$renderer4.push(`</textarea></div> <div class="flex justify-end gap-2">`);
          Button($$renderer4, {
            variant: "secondary",
            type: "button",
            onclick: () => showModal = false,
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->Cancel`);
            }
          });
          $$renderer4.push(`<!----> `);
          Button($$renderer4, {
            type: "submit",
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->Save Item`);
            }
          });
          $$renderer4.push(`<!----></div></form>`);
        };
        Modal($$renderer3, {
          title: editing ? "Edit Item" : "New Item",
          size: "xl",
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
        title: "Delete Item",
        message: "This action cannot be undone.",
        onConfirm: remove,
        onCancel: () => showDelete = false,
        get open() {
          return showDelete;
        },
        set open($$value) {
          showDelete = $$value;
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
