import React from "react";
import { Github, Linkedin, Mail, Search } from "lucide-react";
import { profile, navLinks } from "@/data/portfolio";
import { scrollToSection } from "@/lib/scroll";
import { openCommandPalette, PALETTE_SHORTCUT } from "@/lib/actions";

const socials = [
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-black">
      {/* Right padding on small screens keeps clear of the floating back-to-top button. */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 pr-20 sm:pr-24 lg:pr-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2">
            <p className="text-lg font-bold">{profile.name}</p>
            <p className="text-sm text-muted-foreground">{profile.title}</p>
            <button
              type="button"
              onClick={openCommandPalette}
              className="mt-2 inline-flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              Jump anywhere
              <kbd className="rounded border border-border bg-muted px-1.5 font-mono text-[10px]">
                {PALETTE_SHORTCUT}
              </kbd>
            </button>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm sm:grid-cols-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex gap-2" aria-label="Social links">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="mt-10 text-xs text-muted-foreground">
          © {year} {profile.name}. Built with React and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
