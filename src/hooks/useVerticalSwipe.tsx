import { useRef, type RefObject, type TouchEvent } from "react";

const MIN_DISTANCE = 60;

// Calls onSwipe for a clear up or down swipe. If the area can still scroll
// that way, the swipe only scrolls it.
const useVerticalSwipe = (
  direction: "up" | "down",
  scrollRef: RefObject<HTMLElement | null>,
  onSwipe: () => void
) => {
  const start = useRef<{ x: number; y: number } | null>(null);

  const atEdge = () => {
    const el = scrollRef.current;
    if (!el) return true;
    return direction === "down"
      ? el.scrollTop <= 0
      : el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
  };

  return {
    onTouchStart: (e: TouchEvent) => {
      const { clientX: x, clientY: y } = e.touches[0];
      start.current = e.touches.length === 1 && atEdge() ? { x, y } : null;
    },
    onTouchEnd: (e: TouchEvent) => {
      if (!start.current) return;
      const { clientX, clientY } = e.changedTouches[0];
      const dx = Math.abs(clientX - start.current.x);
      const dy = clientY - start.current.y;
      start.current = null;
      const distance = direction === "up" ? -dy : dy;
      if (distance > MIN_DISTANCE && distance > dx * 1.5) onSwipe();
    },
  };
};

export default useVerticalSwipe;
