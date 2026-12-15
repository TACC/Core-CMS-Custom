import {overrideShadowStylesheet} from "../../generic_assets/js/override-shadow-dom.js";

// To inject a stylesheet into XRAS snippet's shadow DOM
// TODO: @xras/ui `shadowTarget` extraStylesheets (data/API may change) — SEE PR #661
export function overrideXrasShadowStylesheet(host, stylesheetHref) {
  return overrideShadowStylesheet(host, stylesheetHref, {
    // Because @xras/resource-catalog `renderCatalog` injects late inline `<style>` siblings
    waitForShadowSelector: "style",
  });
}
