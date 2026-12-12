import React, { useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import SectionHeader from "./SectionHeader";
import TechLogo from "./TechLogo";
import { experience } from "@/data/portfolio";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { NAV_OFFSET } from "@/lib/scroll";

const PIN_TOP = NAV_OFFSET + 24; // where the left card sticks, below the nav
const ACTIVE_LINE = "60%"; // a group becomes "current" when its top passes this

// Desktop (lg+) with motion allowed: the left card is pinned by GSAP while the
// detail cards scroll past; the rail fills with progress and the current group
// and its step are highlighted. Everyone else gets the same content, static.
function useExperienceTimeline(sectionRef, enabled) {
  useEffect(() => {
    if (!enabled) return;
    const section = sectionRef.current;
    let ctx;
    let cancelled = false;

    import("@/lib/gsap").then(({ gsap, ScrollTrigger }) => {
      if (cancelled || !section) return;
      section.dataset.expAnimated = "true";

      ctx = gsap.context(() => {
        section.querySelectorAll("[data-exp-job]").forEach((job) => {
          const pinEl = job.querySelector("[data-exp-pin]");
          const groupsEl = job.querySelector("[data-exp-groups]");
          const fill = job.querySelector("[data-exp-fill]");
          const groups = [...job.querySelectorAll("[data-exp-group]")];
          const steps = [...job.querySelectorAll("[data-exp-step]")];

          ScrollTrigger.create({
            trigger: groupsEl,
            start: `top ${PIN_TOP}px`,
            end: () => `bottom ${PIN_TOP + pinEl.offsetHeight}px`,
            pin: pinEl,
            pinSpacing: false,
          });

          gsap.fromTo(
            fill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: groupsEl,
                start: `top ${ACTIVE_LINE}`,
                end: `bottom ${ACTIVE_LINE}`,
                scrub: 0.4,
              },
            }
          );

          const setActive = (index) => {
            groups.forEach((g, i) => g.classList.toggle("is-active", i === index));
            steps.forEach((s, i) => s.classList.toggle("is-active", i === index));
          };
          groups.forEach((group, i) =>
            ScrollTrigger.create({
              trigger: group,
              start: `top ${ACTIVE_LINE}`,
              onEnter: () => setActive(i),
              onLeaveBack: () => setActive(i - 1),
            })
          );
        });
      }, section);

      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      ctx?.revert();
      if (section) {
        delete section.dataset.expAnimated;
        section
          .querySelectorAll(".is-active")
          .forEach((el) => el.classList.remove("is-active"));
      }
    };
  }, [sectionRef, enabled]);
}

function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  // Read synchronously (useReducedMotion is null on the first render, which
  // would start downloading GSAP before we know motion is unwanted).
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useExperienceTimeline(ref, isDesktop && !prefersReducedMotion);

  return (
    <section
      id="experience"
      ref={ref}
      className="bg-background py-12 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          title="Experience"
          subtitle="Where I've been building production software"
          isInView={isInView}
        />

        {experience.map((job) => (
          // Opacity-only fade: a transform here would break GSAP's pinning.
          <motion.article
            key={`${job.company}-${job.role}`}
            data-exp-job
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-5 lg:gap-10 items-start"
          >
            {/* Left: role summary (pinned on desktop) */}
            <div data-exp-pin>
              <div className="rounded-2xl border border-border bg-card p-5 sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-full bg-primary/15 ring-2 ring-primary flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground leading-snug">
                      {job.role}
                    </h3>
                    <p className="text-primary font-medium text-sm sm:text-base">
                      {job.company}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        {job.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {job.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Steps with progress rail (desktop only) */}
                <ol className="relative mt-6 hidden lg:block pl-6" aria-label="Areas of work">
                  <span
                    aria-hidden="true"
                    className="absolute left-[5px] top-1.5 bottom-1.5 w-0.5 rounded-full bg-border"
                  />
                  <span
                    aria-hidden="true"
                    data-exp-fill
                    className="absolute left-[5px] top-1.5 bottom-1.5 w-0.5 origin-top rounded-full bg-primary"
                  />
                  {job.groups.map((group) => (
                    <li
                      key={group.name}
                      data-exp-step
                      className="relative py-1.5 text-sm text-muted-foreground transition-colors duration-300"
                    >
                      <span
                        aria-hidden="true"
                        data-exp-dot
                        className="absolute -left-6 top-[0.7rem] h-3 w-3 rounded-full border-2 border-border bg-card transition-all duration-300"
                      />
                      {group.name}
                    </li>
                  ))}
                </ol>

                <div className="flex flex-wrap gap-1.5 mt-6 pt-5 border-t border-border">
                  {job.technologies.map((tech) => (
                    <TechLogo key={tech} name={tech} />
                  ))}
                </div>
              </div>
            </div>

            {/* Right: detail cards that scroll past */}
            <div data-exp-groups className="space-y-4 lg:space-y-6">
              {job.groups.map((group) => (
                <div
                  key={group.name}
                  data-exp-group
                  className="rounded-2xl border border-border bg-card p-5 sm:p-6 transition-[opacity,border-color] duration-500"
                >
                  <h4 className="text-base sm:text-lg font-semibold text-foreground mb-3">
                    {group.name}
                  </h4>
                  <ul className="space-y-2">
                    {group.points.map((point) => (
                      <li
                        key={point}
                        className="relative pl-4 text-sm text-muted-foreground leading-relaxed before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-primary/70"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
