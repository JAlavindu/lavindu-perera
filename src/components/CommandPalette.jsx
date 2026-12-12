import React from "react";
import { toast } from "sonner";
import {
  ArrowUp,
  Copy,
  Download,
  FolderGit2,
  Hash,
  Linkedin,
  Mail,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { navLinks, profile, projects } from "@/data/portfolio";
import { scrollToSection, scrollToTop } from "@/lib/scroll";
import { useOpenProject } from "@/lib/projectDrawer";

// The ⌘K palette itself. Loaded lazily by CommandMenu on first open.
function CommandPalette({ open, onOpenChange }) {
  const openProject = useOpenProject();

  // Close first, then act, so scroll/dialog focus aren't fighting the palette.
  const run = (action) => () => {
    onOpenChange(false);
    action();
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast.success("Email copied", { description: profile.email });
    } catch {
      toast.error("Couldn't copy", { description: profile.email });
    }
  };

  const downloadCv = () => {
    const link = document.createElement("a");
    link.href = profile.resumeUrl;
    link.download = "Lavindu_Perera_resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openExternal = (url) =>
    window.open(url, "_blank", "noopener,noreferrer");

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Command palette"
      description="Jump to a section, open a project or run an action"
      className="sm:max-w-lg"
      showCloseButton={false}
    >
      <CommandInput placeholder="Type a command or search…" />
      <CommandList data-lenis-prevent className="max-h-[min(60vh,420px)]">
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Navigate">
          <CommandItem value="top home hero" onSelect={run(scrollToTop)}>
            <ArrowUp aria-hidden="true" />
            Top
          </CommandItem>
          {navLinks.map((link) => (
            <CommandItem
              key={link.id}
              value={`section ${link.label}`}
              onSelect={run(() => scrollToSection(link.id))}
            >
              <Hash aria-hidden="true" />
              {link.label}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Projects">
          {projects.map((project) => (
            <CommandItem
              key={project.id}
              value={`project ${project.title} ${project.technologies.join(" ")}`}
              onSelect={run(() => openProject(project))}
            >
              <FolderGit2 aria-hidden="true" />
              {project.title}
              <span className="ml-auto text-xs text-muted-foreground">
                {project.category}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Actions">
          <CommandItem value="copy email address" onSelect={run(copyEmail)}>
            <Copy aria-hidden="true" />
            Copy email address
          </CommandItem>
          <CommandItem
            value="send a message contact form"
            onSelect={run(() => scrollToSection("contact"))}
          >
            <Mail aria-hidden="true" />
            Send a message
          </CommandItem>
          <CommandItem value="download cv resume" onSelect={run(downloadCv)}>
            <Download aria-hidden="true" />
            Download CV
          </CommandItem>
          <CommandItem
            value="open github profile"
            onSelect={run(() => openExternal(profile.github))}
          >
            <SiGithub aria-hidden="true" />
            Open GitHub
          </CommandItem>
          <CommandItem
            value="open linkedin profile"
            onSelect={run(() => openExternal(profile.linkedin))}
          >
            <Linkedin aria-hidden="true" />
            Open LinkedIn
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

export default CommandPalette;
