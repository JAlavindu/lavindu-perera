import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowRight, FolderGit2, Lock } from "lucide-react";
import { SiGithub } from "react-icons/si";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MagicCard } from "@/components/ui/magic-card";
import { cn } from "@/lib/utils";
import SectionHeader from "./SectionHeader";
import TechLogo from "./TechLogo";
import { projectFilters, projects } from "@/data/portfolio";
import { loadProjectDetail, useOpenProject } from "@/lib/projectDrawer";

const MAX_LOGOS = 5;

function ProjectImage({ project, className }) {
  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-linear-to-br from-primary/30 via-accent to-background">
          <FolderGit2 className="h-10 w-10 text-primary" aria-hidden="true" />
          <span className="px-4 text-center text-sm font-semibold text-foreground/90">
            {project.title}
          </span>
        </div>
      )}
      <Badge className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm text-xs">
        {project.category}
      </Badge>
      {project.team && (
        <Badge
          variant="secondary"
          className="absolute top-3 left-3 backdrop-blur-sm text-xs"
        >
          Team project
        </Badge>
      )}
    </div>
  );
}

function RepoButton({ project, className }) {
  if (!project.githubUrl) {
    return (
      <Button
        variant="ghost"
        size="sm"
        disabled
        className={className}
        aria-label={`${project.title}: private repository`}
      >
        <Lock className="h-4 w-4 mr-1.5" aria-hidden="true" />
        Private
      </Button>
    );
  }
  return (
    <Button variant="ghost" size="sm" asChild className={className}>
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} on GitHub`}
      >
        <SiGithub className="h-4 w-4 mr-1.5" aria-hidden="true" />
        GitHub
      </a>
    </Button>
  );
}

function FeaturedCard({ project, onOpen }) {
  const extra = project.technologies.length - MAX_LOGOS;
  return (
    <MagicCard
      className="h-full rounded-2xl border-border"
      gradientSize={260}
      gradientColor="#3a2208"
      gradientOpacity={0.55}
      gradientFrom="#f97316"
      gradientTo="#fbbf24"
    >
      <article className="flex h-full flex-col">
        <ProjectImage project={project} className="h-48 sm:h-56 rounded-t-2xl" />

        <div className="flex grow flex-col p-5 sm:p-6">
          <h3 className="text-xl sm:text-2xl font-bold text-foreground transition-colors group-hover:text-primary">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, MAX_LOGOS).map((tech) => (
              <TechLogo key={tech} name={tech} />
            ))}
            {extra > 0 && (
              <span className="inline-flex items-center rounded-lg border border-border px-2.5 py-1 text-xs text-muted-foreground">
                +{extra}
              </span>
            )}
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 pt-6">
            <Button
              onClick={() => onOpen(project)}
              onPointerEnter={loadProjectDetail}
              onFocus={loadProjectDetail}
              className="group/cta"
            >
              Read case study
              <ArrowRight
                className="ml-1.5 h-4 w-4 transition-transform group-hover/cta:translate-x-0.5"
                aria-hidden="true"
              />
            </Button>
            <RepoButton project={project} />
          </div>
        </div>
      </article>
    </MagicCard>
  );
}

function CompactCard({ project, onOpen }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-300 hover:border-primary/50">
      <ProjectImage project={project} className="h-36" />
      <div className="flex grow flex-col p-4">
        <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onOpen(project)}
            onPointerEnter={loadProjectDetail}
            onFocus={loadProjectDetail}
          >
            Details
          </Button>
          <RepoButton project={project} />
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [filter, setFilter] = useState("All");
  const openProject = useOpenProject();

  const visible = useMemo(
    () =>
      filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter)),
    [filter]
  );
  const featured = visible.filter((p) => p.featured);
  const more = visible.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      ref={ref}
      className="bg-background py-12 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          title="My Projects"
          subtitle="A showcase of my recent work and creative solutions"
          isInView={isInView}
        />

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          role="group"
          aria-label="Filter projects"
          className="mx-auto mb-8 sm:mb-10 flex w-fit flex-wrap justify-center gap-1 rounded-full border border-border bg-card p-1"
        >
          {projectFilters.map((name) => {
            const active = filter === name;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(name)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary",
                  active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{name}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Featured projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          {featured.length > 0 && (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              <AnimatePresence mode="popLayout" initial={false}>
                {featured.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                  >
                    <FeaturedCard project={project} onOpen={openProject} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* More projects */}
          {more.length > 0 && (
            <div className="mt-12 sm:mt-14">
              <h3 className="mb-5 text-lg sm:text-xl font-semibold text-foreground">
                More projects
              </h3>
              <Carousel opts={{ align: "start", dragFree: true }} className="w-full">
                <CarouselContent className="-ml-4">
                  {more.map((project) => (
                    <CarouselItem
                      key={project.id}
                      className="pl-4 basis-[80%] sm:basis-1/2 lg:basis-1/3"
                    >
                      <CompactCard project={project} onOpen={openProject} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {more.length > 3 && (
                  <>
                    <CarouselPrevious className="hidden lg:flex -left-12" />
                    <CarouselNext className="hidden lg:flex -right-12" />
                  </>
                )}
              </Carousel>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
