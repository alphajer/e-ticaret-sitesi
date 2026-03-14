import { a as attr_class, s as stringify } from "./index2.js";
function Badge($$renderer, $$props) {
  let { variant = "neutral", children } = $$props;
  const variantClasses = {
    success: "bg-green-500/20 text-green-400 border-green-500/30",
    warning: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    danger: "bg-red-500/20 text-red-400 border-red-500/30",
    info: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    neutral: "bg-navy-700 text-navy-300 border-navy-600"
  };
  $$renderer.push(`<span${attr_class(`px-2.5 py-1 text-xs font-medium rounded-full border ${stringify(variantClasses[variant])}`)}>`);
  children($$renderer);
  $$renderer.push(`<!----></span>`);
}
export {
  Badge as B
};
