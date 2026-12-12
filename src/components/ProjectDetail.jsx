import React from "react";
import { ExternalLink, FolderGit2, Lock } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import TechLogo from "./TechLogo";

function DetailSection({ title, children }) {
  return (
    <section>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
        {title}
      </h3>
      {children}
    </section>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-primary/70 before:content-['']"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

// Case-study drawer: slides in from the right on md+ screens and up from the
// bottom on phones. Focus trapping, Esc-to-close and scroll locking come from
// the Radix dialog underneath the Sheet.
function ProjectDetail({ project, open, onOpenChange }) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  if (!project) return null;

  const study = project.caseStudy;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side={isDesktop ? "right" : "bottom"}
        className={
          isDesktop
            ? "w-full sm:max-w-xl lg:max-w-2xl gap-0 bg-card"
            : "max-h-[90vh] gap-0 rounded-t-2xl bg-card"
        }
      >
        {/* Scrollable body. data-lenis-prevent keeps smooth scroll (Phase 4) off it. */}
        <div className="overflow-y-auto" data-lenis-prevent>
          {/* Screenshot */}
          <div className="relative h-48 sm:h-64 overflow-hidden bg-muted">
            {project.image ? (
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-primary/30 via-accent to-background">
                <FolderGit2 className="h-12 w-12 text-primary" aria-hidden="true" />
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-card to-transparent" />
          </div>

          <SheetHeader className="px-5 sm:px-8 pt-2 pb-0">
            <div className="flex flex-wrap gap-1.5">
              <Badge className="bg-primary/90 text-xs">{project.category}</Badge>
              {project.team && (
                <Badge variant="secondary" className="text-xs">
                  Team project
                </Badge>
              )}
            </div>
            <SheetTitle className="text-2xl sm:text-3xl font-bold">
              {project.title}
            </SheetTitle>
            <SheetDescription className="text-sm sm:text-base leading-relaxed">
              {project.description}
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-7 px-5 sm:px-8 py-6">
            {study ? (
              <>
                <DetailSection title="The problem">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {study.problem}
                  </p>
                </DetailSection>

                <DetailSection title="My role">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {study.role}
                  </p>
                </DetailSection>

                <DetailSection title="How it works">
                  {/* Architecture as numbered steps on a rail */}
                  <ol className="relative space-y-3 border-l border-primary/40 pl-5">
                    {study.architecture.map((step, i) => (
                      <li key={step} className="relative">
                        <span className="absolute -left-[1.95rem] top-0 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                          {i + 1}
                        </span>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {step}
                        </p>
                      </li>
                    ))}
                  </ol>
                </DetailSection>

                {study.results?.length > 0 && (
                  <DetailSection title="Results">
                    <BulletList items={study.results} />
                  </DetailSection>
                )}
              </>
            ) : (
              project.highlights.length > 0 && (
                <DetailSection title="Highlights">
                  <BulletList items={project.highlights} />
                </DetailSection>
              )
            )}

            <DetailSection title="Built with">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <TechLogo key={tech} name={tech} />
                ))}
              </div>
            </DetailSection>

            <div className="pt-1">
              {project.githubUrl ? (
                <Button asChild className="w-full sm:w-auto">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub
                    <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              ) : (
                <Button disabled variant="secondary" className="w-full sm:w-auto">
                  <Lock className="mr-2 h-4 w-4" aria-hidden="true" />
                  Private repository
                </Button>
              )}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default ProjectDetail;
