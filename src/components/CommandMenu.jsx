import React, { Suspense, lazy, useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OPEN_PALETTE_EVENT, PALETTE_SHORTCUT } from "@/lib/actions";

const loadPalette = () => import("./CommandPalette");
const CommandPalette = lazy(loadPalette);

// The ⌘K / Ctrl+K trigger: a nav button plus the global keyboard shortcut.
// The palette (cmdk) is downloaded the first time it's opened.
function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const show = () => {
    setMounted(true);
    setOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setMounted(true);
        setOpen((o) => !o);
      }
    };
    const onOpenRequest = () => {
      setMounted(true);
      setOpen(true);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpenRequest);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpenRequest);
    };
  }, []);

  return (
    <>
      {/* Desktop: labelled button with the shortcut */}
      <Button
        variant="outline"
        size="sm"
        onClick={show}
        onPointerEnter={loadPalette}
        className="hidden md:inline-flex h-8 gap-2 rounded-full border-border bg-card/60 px-3 text-xs text-muted-foreground hover:text-foreground"
        aria-label="Open command palette"
      >
        <Search className="h-3.5 w-3.5" aria-hidden="true" />
        Search
        <kbd className="pointer-events-none rounded border border-border bg-muted px-1.5 font-mono text-[10px]">
          {PALETTE_SHORTCUT}
        </kbd>
      </Button>

      {/* Mobile: icon button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={show}
        className="md:hidden"
        aria-label="Open command palette"
      >
        <Search className="h-5 w-5" aria-hidden="true" />
      </Button>

      {mounted && (
        <Suspense fallback={null}>
          <CommandPalette open={open} onOpenChange={setOpen} />
        </Suspense>
      )}
    </>
  );
}

export default CommandMenu;
