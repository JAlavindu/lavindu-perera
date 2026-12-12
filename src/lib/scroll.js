// Scrolling helpers shared by the nav, buttons and the command palette.
// When Lenis smooth scroll is running (see components/SmoothScroll.jsx) it is
// registered here; otherwise these fall back to native scrolling.

let lenis = null;
const listeners = new Set();

// Fixed nav height + a little breathing room. Section anchors themselves use
// CSS scroll-margin-top (scroll-mt-16), which both Lenis and native
// scrollIntoView respect, so no extra offset is passed when scrolling.
export const NAV_OFFSET = 72;

export function setLenis(instance) {
  lenis = instance;
  listeners.forEach((fn) => fn(lenis));
}

export const getLenis = () => lenis;

// Call fn with the Lenis instance now (if any) and whenever it changes.
export function onLenisChange(fn) {
  listeners.add(fn);
  fn(lenis);
  return () => listeners.delete(fn);
}

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Radix dialogs lock page scroll (data-scroll-locked on <body>) until their
// close animation ends. Run fn once the lock is gone, so scrolling from a
// menu or palette item isn't swallowed.
export function whenScrollUnlocked(fn) {
  const locked = () => document.body.hasAttribute("data-scroll-locked");
  if (!locked()) {
    fn();
    return;
  }
  const observer = new MutationObserver(() => {
    if (!locked()) {
      observer.disconnect();
      clearTimeout(fallback);
      requestAnimationFrame(fn);
    }
  });
  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ["data-scroll-locked"],
  });
  // Safety net in case the attribute never changes.
  const fallback = setTimeout(() => {
    observer.disconnect();
    fn();
  }, 1000);
}

export function scrollToSection(id) {
  whenScrollUnlocked(() => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el);
    } else {
      el.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
  });
}

export function scrollToTop() {
  whenScrollUnlocked(() => {
    if (lenis) lenis.scrollTo(0);
    else
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
  });
}
