import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { navLinks, profile } from "@/data/portfolio";
import { scrollToSection, scrollToTop } from "@/lib/scroll";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";
import CommandMenu from "./CommandMenu";

const sectionIds = navLinks.map((link) => link.id);

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  // Reading-progress line under the bar.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    scrollToSection(id); // waits for the menu's scroll lock to release
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-colors duration-300",
        scrolled
          ? "bg-background/70 backdrop-blur-md border-b border-border"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <nav
        aria-label="Main"
        className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        <button
          onClick={scrollToTop}
          className="text-base sm:text-lg font-bold text-foreground hover:text-primary transition-colors rounded-md"
        >
          {profile.name}
        </button>

        <div className="flex items-center gap-2 lg:gap-4">
          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className={cn(
                      "relative block px-2.5 lg:px-3 py-2 text-sm rounded-md transition-colors",
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute inset-x-2.5 lg:inset-x-3 -bottom-px h-0.5 rounded-full bg-primary"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <CommandMenu />

          {/* Mobile menu */}
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="w-6 h-6" />
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm">
              <DialogTitle className="text-lg">Navigate</DialogTitle>
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = active === link.id;
                  return (
                    <li key={link.id}>
                      <button
                        onClick={() => go(link.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "w-full text-left px-3 py-3 text-base rounded-md transition-colors hover:bg-accent",
                          isActive ? "text-primary" : "text-foreground hover:text-primary"
                        )}
                      >
                        {link.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </DialogContent>
          </Dialog>
        </div>
      </nav>

      {/* Scroll progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute bottom-0 left-0 right-0 h-0.5 origin-left bg-primary"
      />
    </header>
  );
}

export default NavBar;
