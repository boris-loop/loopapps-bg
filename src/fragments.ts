export function fragmentId(hash: string) {
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return "";
  }
}

export function toggledProductUrl(href: string, id: string) {
  const url = new URL(href);
  url.hash = fragmentId(url.hash) === id ? "" : id;
  return url.href;
}

/** Restore direct fragment links once the page DOM is attached, including client-only development. */
export function scrollToInitialHash(element: HTMLElement | null) {
  const view = element?.ownerDocument.defaultView;

  if (!element || !view) {
    return;
  }

  const targetId = fragmentId(view.location.hash);
  if (!targetId) {
    return;
  }

  const frame = view.requestAnimationFrame(() => {
    element.ownerDocument.getElementById(targetId)?.scrollIntoView();
  });

  return () => view.cancelAnimationFrame(frame);
}
