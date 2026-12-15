import { useSyncExternalStore } from "react";
import { fragmentId, toggledProductUrl } from "../fragments";

function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}

function currentId() {
  return fragmentId(window.location.hash);
}

export function useProductSelection() {
  return useSyncExternalStore(subscribe, currentId, () => "");
}

export function toggleProduct(id: string) {
  const oldURL = window.location.href;
  const newURL = toggledProductUrl(oldURL, id);

  // Keep the card under the pointer. pushState doesn't scroll or emit hashchange.
  window.history.pushState(null, "", newURL);
  window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL, newURL }));
}
