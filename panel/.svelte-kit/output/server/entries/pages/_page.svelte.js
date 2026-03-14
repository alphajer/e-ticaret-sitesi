import "clsx";
import { redirect } from "@sveltejs/kit";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    throw redirect(307, "/admin");
  });
}
export {
  _page as default
};
