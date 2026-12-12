import React from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Award, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import SectionHeader from "./SectionHeader";
import { education, certifications } from "@/data/portfolio";

function Education() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="education"
      ref={ref}
      className="bg-background py-12 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          title="Education"
          subtitle="Grounded in physics, focused on software"
          isInView={isInView}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Degree */}
          <motion.article
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-2 rounded-xl border border-border bg-card p-5 sm:p-7 hover:border-primary/50 transition-colors duration-300"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg md:text-xl font-semibold text-foreground">
                  {education.degree}
                </h3>
                <p className="text-sm text-primary">{education.institution}</p>
                <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground mt-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {education.period}
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-4">{education.note}</p>
            <h4 className="text-sm font-semibold text-foreground mb-2">
              Relevant modules
            </h4>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {education.modules.map((module) => (
                <Badge
                  key={module}
                  variant="outline"
                  className="text-[10px] sm:text-xs px-2 py-0.5 whitespace-normal text-left"
                >
                  {module}
                </Badge>
              ))}
            </div>
          </motion.article>

          {/* Certifications */}
          <motion.aside
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            className="rounded-xl border border-border bg-card p-5 sm:p-7 hover:border-primary/50 transition-colors duration-300"
          >
            <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">
              Certifications
            </h3>
            <ul className="space-y-4">
              {certifications.map((cert) => (
                <li key={cert.name} className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-foreground leading-snug">
                      {cert.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

export default Education;
