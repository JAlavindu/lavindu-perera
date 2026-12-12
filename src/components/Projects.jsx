import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Lock, FolderGit2 } from "lucide-react";
import { projects } from "@/data/portfolio";

function Projects() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="projects"
      ref={ref}
      className="bg-background py-12 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-8 sm:mb-12 lg:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-3 sm:mb-4">
            My Projects
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-3 sm:mb-4 px-4">
            A showcase of my recent work and creative solutions
          </p>
          <div className="w-20 sm:w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        {/* Carousel Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="relative px-2 sm:px-4 lg:px-12"
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
              dragFree: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-1 sm:-ml-2 md:-ml-4">
              {projects.map((project) => (
                <CarouselItem
                  key={project.id}
                  className="pl-1 sm:pl-2 md:pl-4 basis-[85%] sm:basis-[80%] md:basis-1/2 lg:basis-1/3"
                >
                  <div className="h-full">
                    <Card className="h-full flex flex-col overflow-hidden group hover:shadow-2xl transition-all duration-300 active:scale-95 sm:hover:scale-[1.02] border-2 hover:border-primary/50">
                      {/* Project Image */}
                      <div className="relative h-44 sm:h-48 overflow-hidden bg-muted">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-linear-to-br from-primary/30 via-accent to-background transition-transform duration-500 group-hover:scale-110">
                            <FolderGit2 className="w-10 h-10 text-primary" />
                            <span className="text-sm font-semibold text-foreground/90 px-4 text-center">
                              {project.title}
                            </span>
                          </div>
                        )}

                        {/* Category Badge */}
                        <Badge className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-primary/90 backdrop-blur-sm text-xs">
                          {project.category}
                        </Badge>
                        {project.team && (
                          <Badge
                            variant="secondary"
                            className="absolute top-2 sm:top-3 left-2 sm:left-3 backdrop-blur-sm text-xs"
                          >
                            Team project
                          </Badge>
                        )}
                      </div>

                      {/* Card Content */}
                      <CardHeader className="pb-2 sm:pb-3 px-4 sm:px-6 pt-4 sm:pt-6">
                        <CardTitle className="text-lg sm:text-xl font-bold line-clamp-2 group-hover:text-primary transition-colors">
                          {project.title}
                        </CardTitle>
                        <CardDescription className="text-xs sm:text-sm line-clamp-4">
                          {project.description}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="grow px-4 sm:px-6 space-y-4">
                        {project.highlights.length > 0 && (
                          <ul className="space-y-1.5">
                            {project.highlights.map((point) => (
                              <li
                                key={point}
                                className="relative pl-4 text-xs text-muted-foreground leading-relaxed before:content-[''] before:absolute before:left-0 before:top-1.5 before:w-1.5 before:h-1.5 before:rounded-full before:bg-primary/70"
                              >
                                {point}
                              </li>
                            ))}
                          </ul>
                        )}
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                          {project.technologies.map((tech, index) => (
                            <Badge
                              key={index}
                              variant="outline"
                              className="text-[10px] sm:text-xs px-2 py-0.5"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>

                      <CardFooter className="pt-0 px-4 sm:px-6 pb-4 sm:pb-6">
                        {project.githubUrl ? (
                        <Button
                          variant="ghost"
                          className="w-full h-10 sm:h-9 group-hover:bg-accent transition-colors text-sm"
                          onClick={() =>
                            window.open(
                              project.githubUrl,
                              "_blank",
                              "noopener,noreferrer"
                            )
                          }
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 mr-2"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                          </svg>
                          View on GitHub
                        </Button>
                        ) : (
                          <Button
                            variant="ghost"
                            disabled
                            className="w-full h-10 sm:h-9 text-sm"
                          >
                            <Lock className="h-4 w-4 mr-2" />
                            Private repository
                          </Button>
                        )}
                      </CardFooter>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-6 lg:-left-12 bg-card border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all w-10 h-10" />
            <CarouselNext className="hidden md:flex -right-6 lg:-right-12 bg-card border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all w-10 h-10" />
          </Carousel>
        </motion.div>

        {/* Mobile Swipe Hint */}
        <div className="flex justify-center mt-6 sm:mt-8 gap-2 items-center">
          <p className="text-xs sm:text-sm text-muted-foreground md:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 inline mr-1 animate-pulse"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16l-4-4m0 0l4-4m-4 4h18"
              />
            </svg>
            Swipe to explore projects
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 inline ml-1 animate-pulse"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
