import {overrideShadowStylesheet} from "../../generic_assets/js/override-shadow-dom.js";

const NAIRR_XRAS_CDN =
  "https://cdn.jsdelivr.net/gh/TACC/Core-CMS-Custom@v1/nairr_assets";

// TODO: swap for an `@v1`-style tagged release once this PR merges — SEE PR #660/#662 history
const NAIRR_XRAS_PROJECTS_BROWSER_CDN =
  "https://cdn.jsdelivr.net/gh/TACC/Core-CMS-Custom@cursor/fix-nairr-projects-browser-disable-bootstrap-e12b/nairr_assets";

// To inject NAIRR override CSS into @xras/resource-catalog renderCatalog shadow roots.
// TODO: @xras/ui `shadowTarget` extraStylesheets (data/API may change) — SEE PR #661
export function overrideXrasShadowStylesheetForResources() {
  const host = document.getElementById("resource_catalog_app");
  return overrideShadowStylesheet(host, `${NAIRR_XRAS_CDN}/css/xras-snippet-shadow-dom.resources.css`, {
    waitForShadowSelector: "style",
  });
}

// To inject NAIRR override CSS into @xras/projects-browser renderBrowser shadow roots.
export function overrideXrasShadowStylesheetForProjects() {
  const host = document.getElementById("projects_browser_app");
  return overrideShadowStylesheet(host, `${NAIRR_XRAS_PROJECTS_BROWSER_CDN}/css/xras-snippet-shadow-dom.projects.css`, {
    waitForShadowSelector: "style",
  });
}