import React, { Suspense, lazy, useEffect, useState } from "react";
import { ChevronDown, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { NumberTicker } from "@/components/ui/number-ticker";
import Typewriter from "./Typewriter";
import { motion, useReducedMotion } from "motion/react";
import { metrics, profile, scrollToSection } from "@/data/portfolio";

// three.js is ~500 KB, so load it in its own chunk after first paint.
const ParticleAnimation = lazy(() => import("./ParticleAnimation"));

function useDeferredParticles() {
  const prefersReducedMotion = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setReady(true), {
        timeout: 1500,
      });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(() => setReady(true), 300);
    return () => clearTimeout(id);
  }, [prefersReducedMotion]);

  return ready && !prefersReducedMotion;
}

function Hero() {
  const showParticles = useDeferredParticles();

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-black touch-pan-y">
      {/* Static background: shown immediately and to reduced-motion users */}
      <div className="absolute inset-0 bg-black" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,140,60,0.14),transparent_60%)]"
      />

      {/* Particle animation, loaded lazily */}
      {showParticles && (
        <Suspense fallback={null}>
          <ParticleAnimation />
        </Suspense>
      )}

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto text-center space-y-7 sm:space-y-9">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center gap-3"
          >
            {/* Availability pill */}
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs sm:text-sm font-medium text-emerald-300 backdrop-blur-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </span>

            <div className="space-y-2">
              <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-primary">
                {profile.name}
              </p>
              <p className="text-sm sm:text-base md:text-lg text-white/70">
                {profile.title}
                <span className="block sm:inline sm:before:content-['_·_']">
                  {profile.stack}
                </span>
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          >
            <Typewriter text="Turning 'What if' into 'What's next'" />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2 sm:pt-4"
          >
            <ShimmerButton
              background="var(--primary)"
              shimmerColor="#ffffff"
              borderRadius="0.5rem"
              shimmerDuration="2.5s"
              className="w-full sm:w-auto min-w-[200px] h-12 text-base sm:text-sm font-medium"
              onClick={() => scrollToSection("projects")}
            >
              View My Work
              <ChevronDown className="h-5 w-5 ml-2" aria-hidden="true" />
            </ShimmerButton>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto min-w-[200px] h-12 text-base sm:text-sm bg-white/5 border-white/25 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm"
              onClick={() => scrollToSection("contact")}
            >
              Get In Touch
              <Mail className="h-5 w-5 ml-2" aria-hidden="true" />
            </Button>
          </motion.div>

          {/* Metrics */}
          <motion.dl
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto pt-2"
          >
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col-reverse rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-3 py-3 sm:py-4"
              >
                <dt className="text-[11px] sm:text-xs text-white/60 mt-1">
                  {metric.label}
                </dt>
                <dd className="text-2xl sm:text-3xl font-bold text-primary">
                  <NumberTicker
                    value={metric.value}
                    delay={0.6}
                    className="text-primary tracking-normal"
                  />
                  {metric.suffix}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce hidden md:block"
      >
        <div
          className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2 cursor-pointer hover:border-white/80 transition-colors"
          onClick={() =>
            document
              .getElementById("about")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </motion.div>

      {/* Gradient Overlay for smooth transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 sm:h-40 bg-linear-to-t from-background to-transparent z-10 pointer-events-none"></div>
    </section>
  );
}

export default Hero;
