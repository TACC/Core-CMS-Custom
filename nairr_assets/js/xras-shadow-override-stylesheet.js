/**
 * @xras/resource-catalog `renderCatalog` injects late <style> siblings in its shadow root.
 * Load a host override stylesheet after those so cascade order wins. If a catalog version
 * changes mount behavior, revisit (or use @xras/ui `shadowTarget` extraStylesheets).
 */
export function watchShadowOverrideStylesheet(host, stylesheetHref) {
  const root = host.shadowRoot;
  const link = Object.assign(document.createElement("link"), {
    rel: "stylesheet",
    href: stylesheetHref,
  });
  const ensureOurLinkLoadsLast = () => root.appendChild(link);
  const observer = new MutationObserver(() => {
    const isTheirStylePresent = root.querySelector("style") !== null;
    const isOurStyleLast = root.lastElementChild === link;
    if (isTheirStylePresent && isOurStyleLast) {
      observer.disconnect();
      return;
    }
    if (!isOurStyleLast) {
      ensureOurLinkLoadsLast();
    }
  });
  observer.observe(root, { childList: true });
  ensureOurLinkLoadsLast();
}