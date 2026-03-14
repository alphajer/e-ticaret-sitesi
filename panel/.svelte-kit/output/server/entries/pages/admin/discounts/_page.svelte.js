import { c as escape_html, b as attr, e as ensure_array_like } from "../../../../chunks/index2.js";
import { F as FilterBar, D as DataTable } from "../../../../chunks/FilterBar.js";
import { M as Modal, B as Button } from "../../../../chunks/Button.js";
import { B as Badge } from "../../../../chunks/Badge.js";
import { C as ConfirmDialog } from "../../../../chunks/ConfirmDialog.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const discounts = data.discounts;
    const products = data.products;
    const collections = data.collections;
    let search = "";
    let showModal = false;
    let showDelete = false;
    let editing = null;
    let deletingId = "";
    let saving = false;
    const columns = [
      { key: "code", label: "Code", sortable: true },
      { key: "title", label: "Title", sortable: true },
      { key: "scope_type", label: "Scope", width: "120px" },
      { key: "discount_type", label: "Type", width: "100px" },
      { key: "value", label: "Value", sortable: true, width: "90px" },
      { key: "is_active", label: "Active", width: "90px" },
      { key: "actions", label: "", width: "110px" }
    ];
    function filtered() {
      if (!search) return discounts;
      const q = search.toLowerCase();
      return discounts.filter((d) => String(d.title).toLowerCase().includes(q) || String(d.code || "").toLowerCase().includes(q));
    }
    function openAdd() {
      editing = null;
      showModal = true;
    }
    async function remove() {
      const body = new FormData();
      body.append("id", deletingId);
      const res = await fetch("?/delete", { method: "POST", body });
      if (res.ok) window.location.reload();
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<div class="space-y-6"><div><h1 class="text-2xl font-bold text-white">Discounts</h1> <p class="text-navy-400 mt-1">Manage discount rules</p></div> `);
      {
        let actions = function($$renderer4) {
          Button($$renderer4, {
            onclick: openAdd,
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->New Discount`);
            }
          });
        };
        FilterBar($$renderer3, {
          onSearch: (q) => search = q,
          searchPlaceholder: "Search discount...",
          actions
        });
      }
      $$renderer3.push(`<!----> `);
      {
        let children = function($$renderer4, { row }) {
          $$renderer4.push(`<td class="px-6 py-4 text-sm text-white">${escape_html(row.code || "-")}</td> <td class="px-6 py-4 text-sm text-white">${escape_html(row.title)}</td> <td class="px-6 py-4 text-sm text-navy-300">${escape_html(row.scope_type)}</td> <td class="px-6 py-4 text-sm text-navy-300">${escape_html(row.discount_type)}</td> <td class="px-6 py-4 text-sm text-white">${escape_html(row.value)}</td> <td class="px-6 py-4">`);
          if (row.is_active) {
            $$renderer4.push("<!--[-->");
            Badge($$renderer4, {
              variant: "success",
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Yes`);
              }
            });
          } else {
            $$renderer4.push("<!--[!-->");
            Badge($$renderer4, {
              variant: "neutral",
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->No`);
              }
            });
          }
          $$renderer4.push(`<!--]--></td> <td class="px-6 py-4 text-right"><div class="flex items-center justify-end gap-1"><button class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800">Edit</button> <button class="p-1.5 rounded-lg text-navy-400 hover:text-red-400 hover:bg-navy-800">Delete</button></div></td>`);
        };
        DataTable($$renderer3, {
          columns,
          data: filtered(),
          emptyMessage: "No discounts",
          children
        });
      }
      $$renderer3.push(`<!----></div> `);
      {
        let children = function($$renderer4) {
          $$renderer4.push(`<form class="space-y-4"><input type="hidden" name="id"${attr("value", editing?.id || "")}/> <div class="grid grid-cols-2 gap-4"><div><label for="dc-title" class="block text-sm text-navy-300 mb-1">Title</label> <input id="dc-title" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="text" name="title" required=""${attr("value", editing?.title || "")}/></div> <div><label for="dc-code" class="block text-sm text-navy-300 mb-1">Code</label> <input id="dc-code" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="text" name="code"${attr("value", editing?.code || "")}/></div></div> <div class="grid grid-cols-3 gap-4"><div><label for="dc-scope" class="block text-sm text-navy-300 mb-1">Scope</label> <select id="dc-scope" name="scope_type" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
          $$renderer4.option({ value: "GLOBAL", selected: editing?.scope_type === "GLOBAL" }, ($$renderer5) => {
            $$renderer5.push(`GLOBAL`);
          });
          $$renderer4.option(
            {
              value: "PRODUCT",
              selected: editing?.scope_type === "PRODUCT"
            },
            ($$renderer5) => {
              $$renderer5.push(`PRODUCT`);
            }
          );
          $$renderer4.option(
            {
              value: "COLLECTION",
              selected: editing?.scope_type === "COLLECTION"
            },
            ($$renderer5) => {
              $$renderer5.push(`COLLECTION`);
            }
          );
          $$renderer4.push(`</select></div> <div><label for="dc-type" class="block text-sm text-navy-300 mb-1">Type</label> <select id="dc-type" name="discount_type" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
          $$renderer4.option(
            {
              value: "PERCENT",
              selected: editing?.discount_type === "PERCENT"
            },
            ($$renderer5) => {
              $$renderer5.push(`PERCENT`);
            }
          );
          $$renderer4.option({ value: "FIXED", selected: editing?.discount_type === "FIXED" }, ($$renderer5) => {
            $$renderer5.push(`FIXED`);
          });
          $$renderer4.push(`</select></div> <div><label for="dc-value" class="block text-sm text-navy-300 mb-1">Value</label> <input id="dc-value" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="number" step="0.01" name="value" required=""${attr("value", editing?.value || 0)}/></div></div> <div class="grid grid-cols-3 gap-4"><div><label for="dc-product" class="block text-sm text-navy-300 mb-1">Product</label> <select id="dc-product" name="product_id" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
          $$renderer4.option({ value: "" }, ($$renderer5) => {
            $$renderer5.push(`-`);
          });
          $$renderer4.push(`<!--[-->`);
          const each_array = ensure_array_like(products);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let p = each_array[$$index];
            $$renderer4.option({ value: p.id, selected: editing?.product_id === p.id }, ($$renderer5) => {
              $$renderer5.push(`${escape_html(p.title)}`);
            });
          }
          $$renderer4.push(`<!--]--></select></div> <div><label for="dc-collection" class="block text-sm text-navy-300 mb-1">Collection</label> <select id="dc-collection" name="collection_id" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
          $$renderer4.option({ value: "" }, ($$renderer5) => {
            $$renderer5.push(`-`);
          });
          $$renderer4.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(collections);
          for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
            let c = each_array_1[$$index_1];
            $$renderer4.option({ value: c.id, selected: editing?.collection_id === c.id }, ($$renderer5) => {
              $$renderer5.push(`${escape_html(c.title)}`);
            });
          }
          $$renderer4.push(`<!--]--></select></div> <div><label for="dc-priority" class="block text-sm text-navy-300 mb-1">Priority</label> <input id="dc-priority" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="number" name="priority"${attr("value", editing?.priority || 0)}/></div></div> <div class="grid grid-cols-2 gap-4"><div><label for="dc-start" class="block text-sm text-navy-300 mb-1">Starts</label> <input id="dc-start" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="datetime-local" name="starts_at"${attr("value", editing?.starts_at ? editing.starts_at.slice(0, 16) : "")}/></div> <div><label for="dc-end" class="block text-sm text-navy-300 mb-1">Ends</label> <input id="dc-end" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="datetime-local" name="ends_at"${attr("value", editing?.ends_at ? editing.ends_at.slice(0, 16) : "")}/></div></div> <label class="flex items-center gap-2 text-sm text-white"><input type="checkbox" name="is_active"${attr("checked", editing ? Boolean(editing.is_active) : true, true)}/> Active</label> <div class="flex justify-end gap-2">`);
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
            loading: saving,
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->Save`);
            }
          });
          $$renderer4.push(`<!----></div></form>`);
        };
        Modal($$renderer3, {
          title: editing ? "Edit Discount" : "New Discount",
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
        title: "Delete Discount",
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
