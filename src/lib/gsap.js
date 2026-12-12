// GSAP + ScrollTrigger, loaded on demand (only the desktop Experience
// timeline uses it), and kept in step with Lenis smooth scrolling.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onLenisChange } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

let detach = null;
onLenisChange((lenis) => {
  detach?.();
  detach = null;
  if (!lenis) return;
  const update = () => ScrollTrigger.update();
  const off = lenis.on("scroll", update);
  detach = typeof off === "function" ? off : () => lenis.off("scroll", update);
});

export { gsap, ScrollTrigger };
