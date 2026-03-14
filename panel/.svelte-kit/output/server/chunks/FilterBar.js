import { e as ensure_array_like, a as attr_class, s as stringify, a5 as attr_style, c as escape_html, b as attr, d as derived } from "./index2.js";
function DataTable($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      columns,
      data,
      loading = false,
      emptyMessage = "Veri bulunamadı",
      onRowClick,
      children
    } = $$props;
    let sortKey = "";
    let sortedData = derived(() => () => {
      return data;
    });
    $$renderer2.push(`<div class="overflow-x-auto rounded-lg border border-navy-800"><table class="w-full"><thead class="bg-navy-900"><tr><!--[-->`);
    const each_array = ensure_array_like(columns);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let col = each_array[$$index];
      $$renderer2.push(`<th${attr_class(`px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider ${stringify(col.sortable ? "cursor-pointer hover:text-white select-none" : "")}`)}${attr_style(col.width ? `width: ${col.width}` : "")}><div class="flex items-center gap-2">${escape_html(col.label)} `);
      if (col.sortable && sortKey === col.key) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<svg${attr_class(`w-4 h-4 ${stringify("")}`)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path></svg>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></div></th>`);
    }
    $$renderer2.push(`<!--]--></tr></thead><tbody class="divide-y divide-navy-800 bg-navy-950">`);
    if (loading) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<tr><td${attr("colspan", columns.length)} class="px-6 py-12 text-center"><div class="flex justify-center"><div class="animate-spin rounded-full h-8 w-8 border-b-2 border-gold-400"></div></div></td></tr>`);
    } else if (sortedData()().length === 0) {
      $$renderer2.push("<!--[1-->");
      $$renderer2.push(`<tr><td${attr("colspan", columns.length)} class="px-6 py-12 text-center text-navy-400">${escape_html(emptyMessage)}</td></tr>`);
    } else if (children) {
      $$renderer2.push("<!--[2-->");
      $$renderer2.push(`<!--[-->`);
      const each_array_1 = ensure_array_like(sortedData()());
      for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
        let row = each_array_1[i];
        $$renderer2.push(`<tr${attr_class(`hover:bg-navy-900/50 transition-colors ${stringify(onRowClick ? "cursor-pointer" : "")}`)}>`);
        children($$renderer2, { row, index: i });
        $$renderer2.push(`<!----></tr>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></tbody></table></div>`);
  });
}
function FilterBar($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { onSearch, searchPlaceholder = "Ara...", children, actions } = $$props;
    let searchQuery = "";
    $$renderer2.push(`<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">`);
    if (onSearch) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="relative flex-1 max-w-md"><input type="text"${attr("value", searchQuery)}${attr("placeholder", searchPlaceholder)} class="w-full pl-10 pr-4 py-2.5 bg-navy-900 border border-navy-700 rounded-lg text-white placeholder-navy-400 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 transition-colors"/> <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <div class="flex flex-wrap items-center gap-3">`);
    if (children) {
      $$renderer2.push("<!--[-->");
      children($$renderer2);
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div> `);
    if (actions) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="flex items-center gap-2">`);
      actions($$renderer2);
      $$renderer2.push(`<!----></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}
export {
  DataTable as D,
  FilterBar as F
};
