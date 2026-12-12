import React from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { toast } from "sonner";
import {
  ArrowRight,
  Atom,
  Briefcase,
  ChevronDown,
  Download,
  MessageCircle,
  Users,
} from "lucide-react";
import myImage from "@/assets/images/my-image3.webp";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";
import { cn } from "@/lib/utils";
import ImageParticleBorder from "./ImageParticleBorder";
import SectionHeader from "./SectionHeader";
import TechLogo from "./TechLogo";
import {
  education,
  experience,
  highlightedTech,
  leadership,
  profile,
  skills,
} from "@/data/portfolio";
import { scrollToSection } from "@/lib/scroll";

// One bento tile: card styling plus a staggered fade-in.
function Tile({ isInView, delay = 0, className, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-6 transition-colors duration-300 hover:border-primary/50",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

// Small "eyebrow" label with an icon, used at the top of info tiles.
function TileLabel({ icon, children }) {
  const Icon = icon;
  return (
    <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
      <Icon className="h-4 w-4" aria-hidden="true" />
      {children}
    </p>
  );
}

function SectionLink({ to, children }) {
  return (
    <a
      href={`#${to}`}
      onClick={(e) => {
        e.preventDefault();
        scrollToSection(to);
      }}
      className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
    >
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

function TechMarquee() {
  const prefersReducedMotion = useReducedMotion();
  const half = Math.ceil(highlightedTech.length / 2);
  const rows = [highlightedTech.slice(0, half), highlightedTech.slice(half)];

  // Reduced motion: a static, wrapped list instead of scrolling rows.
  if (prefersReducedMotion) {
    return (
      <div className="flex flex-wrap gap-2">
        {highlightedTech.map((tech) => (
          <TechLogo key={tech} name={tech} size="lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="relative -mx-5 sm:-mx-6">
      {rows.map((row, i) => (
        <Marquee
          key={i}
          reverse={i === 1}
          pauseOnHover
          repeat={3}
          className="[--duration:35s] [--gap:0.75rem] py-1.5"
        >
          {row.map((tech) => (
            <TechLogo key={tech} name={tech} size="lg" />
          ))}
        </Marquee>
      ))}
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 bg-linear-to-r from-card to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 bg-linear-to-l from-card to-transparent" />
    </div>
  );
}

function AboutMe() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.1,
    margin: "0px 0px -100px 0px",
  });

  const job = experience[0];
  const community = leadership[0];
  const totalSkills = skills.reduce((n, g) => n + g.items.length, 0);

  const downloadCv = () => {
    const link = document.createElement("a");
    link.href = profile.resumeUrl;
    link.download = "Lavindu_Perera_resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("CV Downloaded Successfully!", {
      description: "Your download has been completed.",
    });
  };

  return (
    <section
      id="about"
      className="relative bg-background py-12 sm:py-20 px-4 sm:px-6 lg:px-8 -mt-32 sm:-mt-40 pt-32 sm:pt-40"
    >
      {/* Top Gradient Overlay for smooth transition from Hero */}
      <div className="absolute top-0 left-0 right-0 h-32 sm:h-40 bg-linear-to-b from-black/80 to-transparent pointer-events-none"></div>

      <div ref={ref} className="container mx-auto max-w-7xl relative z-10">
        <SectionHeader title="About Me" isInView={isInView} />

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {/* Photo */}
          <Tile
            isInView={isInView}
            delay={0.1}
            className="group p-0 md:row-span-2 min-h-[22rem] sm:min-h-[26rem]"
          >
            <ImageParticleBorder />
            <img
              src={myImage}
              alt={profile.name}
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            {/* Glow + name plate */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-primary/35 via-black/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="text-lg font-semibold text-white">{profile.name}</p>
              <p className="text-sm text-white/70">{profile.location}</p>
            </div>
          </Tile>

          {/* Summary */}
          <Tile isInView={isInView} delay={0.2} className="md:col-span-1 lg:col-span-2">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground mb-3">
              Hello! I'm <span className="text-primary">{profile.name}</span>
            </h3>
            <div className="space-y-3">
              {profile.summary.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm sm:text-base text-muted-foreground leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Tile>

          {/* Now */}
          <Tile isInView={isInView} delay={0.3}>
            <TileLabel icon={Briefcase}>Now</TileLabel>
            <h4 className="text-lg font-semibold text-foreground leading-snug">
              {job.role}
            </h4>
            <p className="text-sm text-primary">{job.company}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Building reports, auth and microservice features with Java,
              Spring Boot and Angular.
            </p>
            <SectionLink to="experience">See experience</SectionLink>
          </Tile>

          {/* Physics -> Software */}
          <Tile isInView={isInView} delay={0.35}>
            <TileLabel icon={Atom}>Physics → Software</TileLabel>
            <h4 className="text-lg font-semibold text-foreground leading-snug">
              BSc (Hons) Applied Sciences
            </h4>
            <p className="text-sm text-primary">Physics specialisation · USJ</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {education.note} {education.period}.
            </p>
            <SectionLink to="education">See education</SectionLink>
          </Tile>

          {/* Community */}
          <Tile isInView={isInView} delay={0.4}>
            <TileLabel icon={Users}>Community</TileLabel>
            <h4 className="text-lg font-semibold text-foreground leading-snug">
              {community.role}, IEEE Computer Society
            </h4>
            <p className="text-sm text-primary">University of Sri Jayewardenepura</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Founded BeautyOfCloud and AlgoAce, and led a 300+ team
              inter-university hackathon.
            </p>
            <SectionLink to="leadership">See leadership</SectionLink>
          </Tile>

          {/* Tech stack */}
          <Tile isInView={isInView} delay={0.45} className="md:col-span-2">
            <h4 className="text-lg font-semibold text-foreground mb-4">
              Tech I work with
            </h4>
            <TechMarquee />

            <details className="group/skills mt-4">
              <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                All skills ({totalSkills})
                <ChevronDown
                  className="h-4 w-4 transition-transform group-open/skills:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="mt-4 space-y-3">
                {skills.map(({ group, items }) => (
                  <div key={group}>
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                      {group}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {items.map((tech) => (
                        <TechLogo key={tech} name={tech} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </details>
          </Tile>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.55, ease: "easeOut" }}
          className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-8 sm:mt-10"
        >
          <Button
            className="w-full sm:w-auto h-11 sm:h-10 text-base sm:text-sm"
            size="lg"
            onClick={downloadCv}
          >
            <Download className="h-5 w-5 mr-2" aria-hidden="true" />
            Download CV
          </Button>
          <Button
            variant="outline"
            className="w-full sm:w-auto h-11 sm:h-10 text-base sm:text-sm"
            size="lg"
            onClick={() => scrollToSection("contact")}
          >
            <MessageCircle className="h-5 w-5 mr-2" aria-hidden="true" />
            Contact Me
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutMe;
