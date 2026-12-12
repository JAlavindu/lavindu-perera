// Small user actions shared by several sections and the command palette.
import { toast } from "sonner";
import { profile } from "@/data/portfolio";

export function downloadCv() {
  const link = document.createElement("a");
  link.href = profile.resumeUrl;
  link.download = "Lavindu_Perera_resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  toast.success("CV downloaded", {
    description: "Thanks for your interest!",
  });
}

export async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email);
    toast.success("Email copied", { description: profile.email });
  } catch {
    // Clipboard can be blocked (e.g. insecure context): show it instead.
    toast.error("Couldn't copy automatically", { description: profile.email });
  }
}

export const openExternal = (url) =>
  window.open(url, "_blank", "noopener,noreferrer");

// Lets any button open the ⌘K palette (CommandMenu listens for this event).
export const OPEN_PALETTE_EVENT = "open-command-palette";
export const openCommandPalette = () =>
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));

const isMac =
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
export const PALETTE_SHORTCUT = isMac ? "⌘K" : "Ctrl K";
