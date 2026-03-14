import { c as escape_html, b as attr, e as ensure_array_like } from "../../../../../chunks/index2.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let title = data.product.title;
    let slug = data.product.slug;
    $$renderer2.push(`<div class="space-y-6"><div class="flex items-center justify-between"><div><h1 class="text-2xl font-bold text-white">Edit Product</h1> <p class="text-navy-400 mt-1">${escape_html(data.product.title)}</p></div> <a class="text-gold-400 hover:text-gold-300" href="/admin/products">Back</a></div> <form method="POST" action="?/save" class="bg-navy-900 rounded-xl border border-navy-800 p-5 space-y-4"><div class="grid grid-cols-2 gap-4"><div><label for="pe-title" class="block text-sm text-navy-300 mb-1">Title</label> <input id="pe-title" name="title"${attr("value", title)} required="" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div> <div><label for="pe-slug" class="block text-sm text-navy-300 mb-1">Slug</label> <input id="pe-slug" name="slug"${attr("value", slug)} required="" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div></div> <div><label for="pe-short" class="block text-sm text-navy-300 mb-1">Short Description</label> <input id="pe-short" name="short_description" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"${attr("value", data.product.short_description || "")}/></div> <div><label for="pe-desc" class="block text-sm text-navy-300 mb-1">Description</label> <textarea id="pe-desc" name="description" rows="4" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none">`);
    const $$body = escape_html(data.product.description || "");
    if ($$body) {
      $$renderer2.push(`${$$body}`);
    }
    $$renderer2.push(`</textarea></div> <div class="grid grid-cols-4 gap-4"><div><label for="pe-price" class="block text-sm text-navy-300 mb-1">Base Price</label> <input id="pe-price" type="number" step="0.01" name="base_price" required="" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"${attr("value", data.product.base_price)}/></div> <div><label for="pe-currency" class="block text-sm text-navy-300 mb-1">Currency</label> <select id="pe-currency" name="currency_code" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
    $$renderer2.option({ value: "TRY", selected: data.product.currency_code === "TRY" }, ($$renderer3) => {
      $$renderer3.push(`TRY`);
    });
    $$renderer2.option({ value: "USD", selected: data.product.currency_code === "USD" }, ($$renderer3) => {
      $$renderer3.push(`USD`);
    });
    $$renderer2.option({ value: "EUR", selected: data.product.currency_code === "EUR" }, ($$renderer3) => {
      $$renderer3.push(`EUR`);
    });
    $$renderer2.push(`</select></div> <div><label for="pe-status" class="block text-sm text-navy-300 mb-1">Status</label> <select id="pe-status" name="status" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
    $$renderer2.option({ value: "DRAFT", selected: data.product.status === "DRAFT" }, ($$renderer3) => {
      $$renderer3.push(`DRAFT`);
    });
    $$renderer2.option({ value: "ACTIVE", selected: data.product.status === "ACTIVE" }, ($$renderer3) => {
      $$renderer3.push(`ACTIVE`);
    });
    $$renderer2.option(
      {
        value: "ARCHIVED",
        selected: data.product.status === "ARCHIVED"
      },
      ($$renderer3) => {
        $$renderer3.push(`ARCHIVED`);
      }
    );
    $$renderer2.push(`</select></div> <div><label for="pe-badge" class="block text-sm text-navy-300 mb-1">Badge</label> <input id="pe-badge" name="badge_label" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"${attr("value", data.product.badge_label || "")}/></div></div> <div><label class="block text-sm text-navy-300 mb-2">Categories</label> <div class="grid grid-cols-2 md:grid-cols-3 gap-2"><!--[-->`);
    const each_array = ensure_array_like(data.categories);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let c = each_array[$$index];
      $$renderer2.push(`<label class="flex items-center gap-2 text-sm text-white"><input type="checkbox" name="category_ids"${attr("value", c.id)}${attr("checked", data.selectedIds.includes(c.id), true)}/> ${escape_html(c.name)}</label>`);
    }
    $$renderer2.push(`<!--]--></div></div> <div class="flex items-center gap-4"><label class="flex items-center gap-2 text-sm text-white"><input type="checkbox" name="is_new"${attr("checked", Boolean(data.product.is_new), true)}/> New</label> <label class="flex items-center gap-2 text-sm text-white"><input type="checkbox" name="is_featured_global"${attr("checked", Boolean(data.product.is_featured_global), true)}/> Featured</label></div> <div class="flex justify-end"><button class="px-4 py-2 bg-gold-500 text-black rounded-lg font-medium" type="submit">Save Product</button></div></form></div>`);
  });
}
export {
  _page as default
};
