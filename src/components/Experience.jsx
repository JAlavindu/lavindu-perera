import React from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import SectionHeader from "./SectionHeader";
import { experience } from "@/data/portfolio";

function Experience() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="bg-background py-12 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="container mx-auto max-w-5xl">
        <SectionHeader
          title="Experience"
          subtitle="Where I've been building production software"
          isInView={isInView}
        />

        <div className="relative">
          {/* Timeline rail */}
          <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-linear-to-b from-primary via-primary/40 to-transparent" />

          {experience.map((job, i) => (
            <motion.article
              key={`${job.company}-${job.role}`}
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.15, ease: "easeOut" }}
              className="relative pl-12 sm:pl-16 pb-8 last:pb-0"
            >
              {/* Timeline node */}
              <div className="absolute left-0 sm:left-2 top-1 w-8 h-8 rounded-full bg-primary/15 ring-2 ring-primary flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-primary" />
              </div>

              <div className="rounded-xl border border-border bg-card p-5 sm:p-7 hover:border-primary/50 transition-colors duration-300">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-5">
                  <div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-foreground">
                      {job.role}
                    </h3>
                    <p className="text-primary font-medium text-sm sm:text-base">
                      {job.company}
                    </p>
                  </div>
                  <div className="flex flex-wrap md:flex-col md:items-end gap-x-4 gap-y-1 text-xs sm:text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {job.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.location}
                    </span>
                  </div>
                </div>

                <div className="space-y-5">
                  {job.groups.map((group) => (
                    <div key={group.name}>
                      <h4 className="text-sm sm:text-base font-semibold text-foreground mb-2">
                        {group.name}
                      </h4>
                      <ul className="space-y-1.5">
                        {group.points.map((point) => (
                          <li
                            key={point}
                            className="relative pl-4 text-xs sm:text-sm text-muted-foreground leading-relaxed before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-primary/70"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-6 pt-5 border-t border-border">
                  {job.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-[10px] sm:text-xs px-2 py-0.5"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
