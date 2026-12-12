import React from "react";
import { motion, useInView } from "framer-motion";
import { Users, Trophy, Calendar } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { leadership, achievements } from "@/data/portfolio";

function Leadership() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="leadership"
      ref={ref}
      className="bg-background py-12 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          title="Leadership & Achievements"
          subtitle="Building communities as well as code"
          isInView={isInView}
        />

        {/* Roles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {leadership.map((item, i) => (
            <motion.article
              key={item.role}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.12, ease: "easeOut" }}
              className="group rounded-xl border border-border bg-card p-5 sm:p-6 hover:border-primary/50 hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-foreground">
                {item.role}
              </h3>
              <p className="text-xs sm:text-sm text-primary mb-1">{item.org}</p>
              <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                <Calendar className="w-3.5 h-3.5" />
                {item.period}
              </p>
              <ul className="space-y-1.5">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="relative pl-4 text-xs sm:text-sm text-muted-foreground leading-relaxed before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-primary/70"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        {/* Achievements */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
          className="text-xl sm:text-2xl font-semibold text-foreground text-center mb-6 sm:mb-8"
        >
          Achievements
        </motion.h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {achievements.map((award, i) => (
            <motion.div
              key={award.detail}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
              }
              transition={{ duration: 0.5, delay: 0.6 + i * 0.1, ease: "easeOut" }}
              className="group rounded-xl border border-border bg-card p-5 text-center hover:border-primary/50 transition-colors duration-300"
            >
              <Trophy className="w-7 h-7 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <p className="text-base font-semibold text-foreground">
                {award.title}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                {award.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Leadership;
