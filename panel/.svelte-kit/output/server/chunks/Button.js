import { a as attr_class, c as escape_html, a6 as bind_props, s as stringify, b as attr } from "./index2.js";
function Modal($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { open = void 0, title, size = "md", onClose, children, footer } = $$props;
    const sizeClasses = {
      sm: "max-w-md",
      md: "max-w-lg",
      lg: "max-w-2xl",
      xl: "max-w-4xl"
    };
    if (open) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 svelte-ta60gp" role="dialog" aria-modal="true"><div${attr_class(`w-full ${stringify(sizeClasses[size])} bg-navy-900 rounded-xl border border-navy-700 shadow-2xl animate-in zoom-in-95 duration-200`, "svelte-ta60gp")}><div class="flex items-center justify-between px-6 py-4 border-b border-navy-700"><h3 class="text-lg font-semibold text-white">${escape_html(title)}</h3> <button class="p-1 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800 transition-colors"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div> <div class="px-6 py-4 max-h-[70vh] overflow-y-auto">`);
      if (children) {
        $$renderer2.push("<!--[-->");
        children($$renderer2);
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></div> `);
      if (footer) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<div class="px-6 py-4 border-t border-navy-700 bg-navy-800/50 rounded-b-xl">`);
        footer($$renderer2);
        $$renderer2.push(`<!----></div>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></div></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { open });
  });
}
function Button($$renderer, $$props) {
  let {
    variant = "primary",
    size = "md",
    disabled = false,
    loading = false,
    type = "button",
    onclick,
    children
  } = $$props;
  const variantClasses = {
    primary: "bg-gold-500 hover:bg-gold-400 text-navy-950 font-medium",
    secondary: "bg-navy-700 hover:bg-navy-600 text-white",
    danger: "bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30",
    ghost: "bg-transparent hover:bg-navy-800 text-navy-300 hover:text-white"
  };
  const sizeClasses = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base"
  };
  $$renderer.push(`<button${attr("type", type)}${attr("disabled", disabled, true)}${attr_class(`inline-flex items-center justify-center gap-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${stringify(variantClasses[variant])} ${stringify(sizeClasses[size])}`)}>`);
  if (loading) {
    $$renderer.push("<!--[-->");
    $$renderer.push(`<svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`);
  } else {
    $$renderer.push("<!--[!-->");
  }
  $$renderer.push(`<!--]--> `);
  children($$renderer);
  $$renderer.push(`<!----></button>`);
}
export {
  Button as B,
  Modal as M
};
