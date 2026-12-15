/**
 * To inject a stylesheet into a given shadow DOM
 * @param {HTMLElement} host Mount element with an open shadow root.
 * @param {string} stylesheetHref Override stylesheet URL (loaded inside the shadow root).
 * @param {object} [opts]
 * @param {string} [opts.waitForShadowSelector] Do not stop until this selector matches in the shadow root and the override link is last. Omit only if nothing else will be added after mount (otherwise you may disconnect too early).
 * @param {(root: ShadowRoot, link: HTMLLinkElement) => boolean} [opts.isReady] Replaces the default ready check entirely.
 */
export function overrideShadowStylesheet(host, stylesheetHref, opts = {}) {
  const { waitForShadowSelector, isReady } = opts;
  const root = host.shadowRoot;
  const link = Object.assign(document.createElement("link"), {
    rel: "stylesheet",
    href: stylesheetHref,
  });

  const ensureOurLinkLoadsLast = () => root.appendChild(link);

  const observer = new MutationObserver(() => {
    const waitForMet = (
      waitForShadowSelector == null ||
      root.querySelector(waitForShadowSelector) !== null
    );
    const isOurStyleLast = (root.lastElementChild === link);
    const readyToStop = isReady
      ? isReady(root, link)
      : (isOurStyleLast && waitForMet);
    if (readyToStop) {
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
