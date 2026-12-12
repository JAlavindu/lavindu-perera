import { useEffect, useState } from "react";

// Returns the id of the section currently crossing the middle of the screen
// (or null at the very top, over the hero). `ids` must be a stable array.
export function useActiveSection(ids) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        setActive(ids.find((id) => visible.get(id)) ?? null);
      },
      // A thin band just above the middle of the viewport.
      { rootMargin: "-40% 0px -55% 0px" }
    );

    ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [ids]);

  return active;
}
