import { type RefObject, useEffect, useState } from "react";

// True once the element has come within one screen of the window, and true from then on.
export default function useNear(ref: RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const view = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        view.disconnect();
        setNear(true);
      },
      { rootMargin: "100% 0px" },
    );
    view.observe(element);
    return () => view.disconnect();
  }, [ref]);

  return near;
}
