import { c as escape_html, b as attr, e as ensure_array_like } from "../../../../chunks/index2.js";
import { F as FilterBar, D as DataTable } from "../../../../chunks/FilterBar.js";
import { M as Modal, B as Button } from "../../../../chunks/Button.js";
import { B as Badge } from "../../../../chunks/Badge.js";
import { C as ConfirmDialog } from "../../../../chunks/ConfirmDialog.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const reviews = data.reviews;
    const products = data.products;
    let search = "";
    let showModal = false;
    let showDelete = false;
    let editing = null;
    let deletingId = "";
    let saving = false;
    const columns = [
      { key: "product_title", label: "Product" },
      { key: "author_name", label: "Author", sortable: true },
      { key: "city", label: "City", width: "120px" },
      {
        key: "rating",
        label: "Rating",
        width: "80px",
        sortable: true
      },
      { key: "status", label: "Status", width: "100px" },
      { key: "actions", label: "", width: "110px" }
    ];
    function filtered() {
      if (!search) return reviews;
      const q = search.toLowerCase();
      return reviews.filter((r) => String(r.author_name).toLowerCase().includes(q) || String(r.product_title).toLowerCase().includes(q));
    }
    function badge(status) {
      if (status === "PUBLISHED") return "success";
      if (status === "PENDING") return "warning";
      if (status === "HIDDEN") return "danger";
      return "neutral";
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
      $$renderer3.push(`<div class="space-y-6"><div><h1 class="text-2xl font-bold text-white">Reviews</h1> <p class="text-navy-400 mt-1">Manage product reviews</p></div> `);
      {
        let actions = function($$renderer4) {
          Button($$renderer4, {
            onclick: openAdd,
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->New Review`);
            }
          });
        };
        FilterBar($$renderer3, {
          onSearch: (q) => search = q,
          searchPlaceholder: "Search review...",
          actions
        });
      }
      $$renderer3.push(`<!----> `);
      {
        let children = function($$renderer4, { row }) {
          $$renderer4.push(`<td class="px-6 py-4 text-sm text-white">${escape_html(row.product_title)}</td> <td class="px-6 py-4 text-sm text-white">${escape_html(row.author_name)}</td> <td class="px-6 py-4 text-sm text-navy-300">${escape_html(row.city || "-")}</td> <td class="px-6 py-4 text-sm text-white">${escape_html(row.rating)}/5</td> <td class="px-6 py-4">`);
          Badge($$renderer4, {
            variant: badge(row.status),
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->${escape_html(row.status)}`);
            }
          });
          $$renderer4.push(`<!----></td> <td class="px-6 py-4 text-right"><div class="flex items-center justify-end gap-1"><button class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800">Edit</button> <button class="p-1.5 rounded-lg text-navy-400 hover:text-red-400 hover:bg-navy-800">Delete</button></div></td>`);
        };
        DataTable($$renderer3, {
          columns,
          data: filtered(),
          emptyMessage: "No reviews",
          children
        });
      }
      $$renderer3.push(`<!----></div> `);
      {
        let children = function($$renderer4) {
          $$renderer4.push(`<form class="space-y-4"><input type="hidden" name="id"${attr("value", editing?.id || "")}/> <div class="grid grid-cols-2 gap-4"><div><label for="rv-product" class="block text-sm text-navy-300 mb-1">Product</label> <select id="rv-product" name="product_id" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" required="">`);
          $$renderer4.option({ value: "" }, ($$renderer5) => {
            $$renderer5.push(`Select product`);
          });
          $$renderer4.push(`<!--[-->`);
          const each_array = ensure_array_like(products);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let p = each_array[$$index];
            $$renderer4.option({ value: p.id, selected: editing?.product_id === p.id }, ($$renderer5) => {
              $$renderer5.push(`${escape_html(p.title)}`);
            });
          }
          $$renderer4.push(`<!--]--></select></div> <div><label for="rv-author" class="block text-sm text-navy-300 mb-1">Author</label> <input id="rv-author" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="text" name="author_name" required=""${attr("value", editing?.author_name || "")}/></div></div> <div class="grid grid-cols-3 gap-4"><div><label for="rv-city" class="block text-sm text-navy-300 mb-1">City</label> <input id="rv-city" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="text" name="city"${attr("value", editing?.city || "")}/></div> <div><label for="rv-rating" class="block text-sm text-navy-300 mb-1">Rating</label> <input id="rv-rating" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="number" min="1" max="5" name="rating"${attr("value", editing?.rating || 5)}/></div> <div><label for="rv-status" class="block text-sm text-navy-300 mb-1">Status</label> <select id="rv-status" name="status" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
          $$renderer4.option(
            {
              value: "PUBLISHED",
              selected: editing?.status === "PUBLISHED"
            },
            ($$renderer5) => {
              $$renderer5.push(`PUBLISHED`);
            }
          );
          $$renderer4.option({ value: "PENDING", selected: editing?.status === "PENDING" }, ($$renderer5) => {
            $$renderer5.push(`PENDING`);
          });
          $$renderer4.option({ value: "HIDDEN", selected: editing?.status === "HIDDEN" }, ($$renderer5) => {
            $$renderer5.push(`HIDDEN`);
          });
          $$renderer4.push(`</select></div></div> <div><label for="rv-text" class="block text-sm text-navy-300 mb-1">Review</label> <textarea id="rv-text" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none" rows="4" name="review_text" required="">`);
          const $$body = escape_html(editing?.review_text || "");
          if ($$body) {
            $$renderer4.push(`${$$body}`);
          }
          $$renderer4.push(`</textarea></div> <div class="grid grid-cols-2 gap-4"><div><label for="rv-size" class="block text-sm text-navy-300 mb-1">Size Info</label> <input id="rv-size" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="text" name="size_info"${attr("value", editing?.size_info || "")}/></div> <div><label for="rv-fit" class="block text-sm text-navy-300 mb-1">Fit Info</label> <input id="rv-fit" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="text" name="fit_info"${attr("value", editing?.fit_info || "")}/></div></div> <label class="flex items-center gap-2 text-sm text-white"><input type="checkbox" name="verified_purchase"${attr("checked", editing ? Boolean(editing.verified_purchase) : false, true)}/> Verified Purchase</label> <div class="flex justify-end gap-2">`);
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
          title: editing ? "Edit Review" : "New Review",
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
        title: "Delete Review",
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
