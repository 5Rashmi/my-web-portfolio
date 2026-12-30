import { useSyncExternalStore } from "react";

// Keep in step with the `compact` variant in index.css.
const query = window.matchMedia("(width < 80rem), (pointer: coarse)");

const subscribe = (onChange: () => void) => {
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

// Phones, tablets and small windows: a scrolling page instead of a draggable desktop.
const useIsCompact = () => useSyncExternalStore(subscribe, () => query.matches);

export default useIsCompact;
