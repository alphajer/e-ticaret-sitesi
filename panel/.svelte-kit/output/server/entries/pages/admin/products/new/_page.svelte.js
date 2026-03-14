import { b as attr, e as ensure_array_like, c as escape_html } from "../../../../../chunks/index2.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let title = "";
    let slug = "";
    $$renderer2.push(`<div class="space-y-6"><div class="flex items-center justify-between"><div><h1 class="text-2xl font-bold text-white">New Product</h1> <p class="text-navy-400 mt-1">Create product record</p></div> <a class="text-gold-400 hover:text-gold-300" href="/admin/products">Back</a></div> <form method="POST" action="?/create" class="bg-navy-900 rounded-xl border border-navy-800 p-5 space-y-4"><div class="grid grid-cols-2 gap-4"><div><label for="pn-title" class="block text-sm text-navy-300 mb-1">Title</label> <input id="pn-title" name="title"${attr("value", title)} required="" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div> <div><label for="pn-slug" class="block text-sm text-navy-300 mb-1">Slug</label> <input id="pn-slug" name="slug"${attr("value", slug)} required="" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div></div> <div><label for="pn-short" class="block text-sm text-navy-300 mb-1">Short Description</label> <input id="pn-short" name="short_description" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div> <div><label for="pn-desc" class="block text-sm text-navy-300 mb-1">Description</label> <textarea id="pn-desc" name="description" rows="4" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none"></textarea></div> <div class="grid grid-cols-4 gap-4"><div><label for="pn-price" class="block text-sm text-navy-300 mb-1">Base Price</label> <input id="pn-price" type="number" step="0.01" name="base_price" required="" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div> <div><label for="pn-currency" class="block text-sm text-navy-300 mb-1">Currency</label> <select id="pn-currency" name="currency_code" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
    $$renderer2.option({ value: "TRY" }, ($$renderer3) => {
      $$renderer3.push(`TRY`);
    });
    $$renderer2.option({ value: "USD" }, ($$renderer3) => {
      $$renderer3.push(`USD`);
    });
    $$renderer2.option({ value: "EUR" }, ($$renderer3) => {
      $$renderer3.push(`EUR`);
    });
    $$renderer2.push(`</select></div> <div><label for="pn-status" class="block text-sm text-navy-300 mb-1">Status</label> <select id="pn-status" name="status" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">`);
    $$renderer2.option({ value: "DRAFT" }, ($$renderer3) => {
      $$renderer3.push(`DRAFT`);
    });
    $$renderer2.option({ value: "ACTIVE" }, ($$renderer3) => {
      $$renderer3.push(`ACTIVE`);
    });
    $$renderer2.option({ value: "ARCHIVED" }, ($$renderer3) => {
      $$renderer3.push(`ARCHIVED`);
    });
    $$renderer2.push(`</select></div> <div><label for="pn-badge" class="block text-sm text-navy-300 mb-1">Badge</label> <input id="pn-badge" name="badge_label" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white"/></div></div> <div><label class="block text-sm text-navy-300 mb-2">Categories</label> <div class="grid grid-cols-2 md:grid-cols-3 gap-2"><!--[-->`);
    const each_array = ensure_array_like(data.categories);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let c = each_array[$$index];
      $$renderer2.push(`<label class="flex items-center gap-2 text-sm text-white"><input type="checkbox" name="category_ids"${attr("value", c.id)}/> ${escape_html(c.name)}</label>`);
    }
    $$renderer2.push(`<!--]--></div></div> <div class="flex items-center gap-4"><label class="flex items-center gap-2 text-sm text-white"><input type="checkbox" name="is_new"/> New</label> <label class="flex items-center gap-2 text-sm text-white"><input type="checkbox" name="is_featured_global"/> Featured</label></div> <div class="flex justify-end"><button class="px-4 py-2 bg-gold-500 text-black rounded-lg font-medium" type="submit">Create Product</button></div></form></div>`);
  });
}
export {
  _page as default
};
