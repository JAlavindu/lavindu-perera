import React, { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { setLenis } from "@/lib/scroll";
import { useMediaQuery } from "@/hooks/useMediaQuery";

// Registers the Lenis instance for lib/scroll.js and pauses smooth scrolling
// while a Radix dialog (sheet, palette, contact form) has locked the page.
function LenisBridge() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    setLenis(lenis);

    const sync = () => {
      if (document.body.hasAttribute("data-scroll-locked")) lenis.stop();
      else lenis.start();
    };
    const observer = new MutationObserver(sync);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-scroll-locked"],
    });
    sync();

    return () => {
      observer.disconnect();
      setLenis(null);
    };
  }, [lenis]);

  return null;
}

// Smooth scrolling for the whole page. Visitors who prefer reduced motion get
// plain native scrolling.
function SmoothScroll({ children }) {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  if (prefersReducedMotion) return children;

  return (
    <ReactLenis root options={{ lerp: 0.1, wheelMultiplier: 1 }}>
      <LenisBridge />
      {children}
    </ReactLenis>
  );
}

export default SmoothScroll;
