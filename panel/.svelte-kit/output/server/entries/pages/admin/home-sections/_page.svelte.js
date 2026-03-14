import { c as escape_html, b as attr } from "../../../../chunks/index2.js";
import { F as FilterBar, D as DataTable } from "../../../../chunks/FilterBar.js";
import { M as Modal, B as Button } from "../../../../chunks/Button.js";
import { B as Badge } from "../../../../chunks/Badge.js";
import { C as ConfirmDialog } from "../../../../chunks/ConfirmDialog.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const sections = data.sections;
    let search = "";
    let showModal = false;
    let showDelete = false;
    let editing = null;
    let deletingId = "";
    let saving = false;
    const columns = [
      {
        key: "display_order",
        label: "Order",
        sortable: true,
        width: "90px"
      },
      { key: "section_key", label: "Section Key", sortable: true },
      { key: "section_type", label: "Type", width: "160px" },
      { key: "title", label: "Title" },
      { key: "status", label: "Status", width: "100px" },
      { key: "actions", label: "", width: "120px" }
    ];
    function filtered() {
      if (!search) return sections;
      const q = search.toLowerCase();
      return sections.filter((s) => String(s.section_key).toLowerCase().includes(q) || String(s.title || "").toLowerCase().includes(q));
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
      $$renderer3.push(`<div class="space-y-6"><div><h1 class="text-2xl font-bold text-white">Home Sections</h1> <p class="text-navy-400 mt-1">Manage home page blocks</p></div> `);
      {
        let actions = function($$renderer4) {
          Button($$renderer4, {
            onclick: openAdd,
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->New Section`);
            }
          });
        };
        FilterBar($$renderer3, {
          onSearch: (q) => search = q,
          searchPlaceholder: "Search section...",
          actions
        });
      }
      $$renderer3.push(`<!----> `);
      {
        let children = function($$renderer4, { row }) {
          $$renderer4.push(`<td class="px-6 py-4 text-sm text-white">${escape_html(row.display_order)}</td> <td class="px-6 py-4 text-sm text-white"><a class="hover:text-gold-400"${attr("href", "/admin/home-sections/" + row.id)}>${escape_html(row.section_key)}</a></td> <td class="px-6 py-4 text-sm text-navy-300">${escape_html(row.section_type)}</td> <td class="px-6 py-4 text-sm text-white">${escape_html(row.title || "-")}</td> <td class="px-6 py-4">`);
          if (row.status === "ACTIVE") {
            $$renderer4.push("<!--[-->");
            Badge($$renderer4, {
              variant: "success",
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->ACTIVE`);
              }
            });
          } else {
            $$renderer4.push("<!--[!-->");
            Badge($$renderer4, {
              variant: "neutral",
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->PASSIVE`);
              }
            });
          }
          $$renderer4.push(`<!--]--></td> <td class="px-6 py-4 text-right"><div class="flex items-center justify-end gap-1"><button class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800">Edit</button> <button class="p-1.5 rounded-lg text-navy-400 hover:text-red-400 hover:bg-navy-800">Delete</button></div></td>`);
        };
        DataTable($$renderer3, {
          columns,
          data: filtered(),
          emptyMessage: "No sections",
          children
        });
      }
      $$renderer3.push(`<!----></div> `);
      {
        let children = function($$renderer4) {
          $$renderer4.push(`<form class="space-y-4"><input type="hidden" name="id"${attr("value", editing?.id || "")}/> <div class="grid grid-cols-2 gap-4"><div><label for="hs-key" class="block text-sm text-navy-300 mb-1">Section Key</label> <input id="hs-key" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" name="section_key" required=""${attr("value", editing?.section_key || "")}/></div> <div><label for="hs-type" class="block text-sm text-navy-300 mb-1">Section Type</label> <select id="hs-type" name="section_type" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
          $$renderer4.option(
            {
              value: "HERO_SLIDER",
              selected: editing?.section_type === "HERO_SLIDER"
            },
            ($$renderer5) => {
              $$renderer5.push(`HERO_SLIDER`);
            }
          );
          $$renderer4.option(
            {
              value: "CATEGORY_TABS",
              selected: editing?.section_type === "CATEGORY_TABS"
            },
            ($$renderer5) => {
              $$renderer5.push(`CATEGORY_TABS`);
            }
          );
          $$renderer4.option(
            {
              value: "FEATURED",
              selected: editing?.section_type === "FEATURED"
            },
            ($$renderer5) => {
              $$renderer5.push(`FEATURED`);
            }
          );
          $$renderer4.option(
            {
              value: "BEST_SELLERS",
              selected: editing?.section_type === "BEST_SELLERS"
            },
            ($$renderer5) => {
              $$renderer5.push(`BEST_SELLERS`);
            }
          );
          $$renderer4.option(
            {
              value: "COLLECTION_GRID",
              selected: editing?.section_type === "COLLECTION_GRID"
            },
            ($$renderer5) => {
              $$renderer5.push(`COLLECTION_GRID`);
            }
          );
          $$renderer4.option(
            {
              value: "BANNER",
              selected: editing?.section_type === "BANNER"
            },
            ($$renderer5) => {
              $$renderer5.push(`BANNER`);
            }
          );
          $$renderer4.push(`</select></div></div> <div class="grid grid-cols-2 gap-4"><div><label for="hs-title" class="block text-sm text-navy-300 mb-1">Title</label> <input id="hs-title" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" name="title"${attr("value", editing?.title || "")}/></div> <div><label for="hs-subtitle" class="block text-sm text-navy-300 mb-1">Subtitle</label> <input id="hs-subtitle" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" name="subtitle"${attr("value", editing?.subtitle || "")}/></div></div> <div class="grid grid-cols-2 gap-4"><div><label for="hs-order" class="block text-sm text-navy-300 mb-1">Display Order</label> <input id="hs-order" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="number" name="display_order"${attr("value", editing?.display_order || 0)}/></div> <div><label for="hs-status" class="block text-sm text-navy-300 mb-1">Status</label> <select id="hs-status" name="status" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
          $$renderer4.option({ value: "ACTIVE", selected: editing?.status === "ACTIVE" }, ($$renderer5) => {
            $$renderer5.push(`ACTIVE`);
          });
          $$renderer4.option({ value: "PASSIVE", selected: editing?.status === "PASSIVE" }, ($$renderer5) => {
            $$renderer5.push(`PASSIVE`);
          });
          $$renderer4.push(`</select></div></div> <div class="grid grid-cols-2 gap-4"><div><label for="hs-start" class="block text-sm text-navy-300 mb-1">Starts</label> <input id="hs-start" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="datetime-local" name="starts_at"${attr("value", editing?.starts_at ? editing.starts_at.slice(0, 16) : "")}/></div> <div><label for="hs-end" class="block text-sm text-navy-300 mb-1">Ends</label> <input id="hs-end" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="datetime-local" name="ends_at"${attr("value", editing?.ends_at ? editing.ends_at.slice(0, 16) : "")}/></div></div> <div><label for="hs-config" class="block text-sm text-navy-300 mb-1">Config JSON</label> <textarea id="hs-config" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none" rows="5" name="config_json">`);
          const $$body = escape_html(editing?.config_json || "{}");
          if ($$body) {
            $$renderer4.push(`${$$body}`);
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
            loading: saving,
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->Save`);
            }
          });
          $$renderer4.push(`<!----></div></form>`);
        };
        Modal($$renderer3, {
          title: editing ? "Edit Section" : "New Section",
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
        title: "Delete Section",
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
