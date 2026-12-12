import React from "react";
import { motion } from "framer-motion";

function SectionHeader({ title, subtitle, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="text-center mb-8 sm:mb-12 lg:mb-16"
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-3 sm:mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-3 sm:mb-4 px-4">
          {subtitle}
        </p>
      )}
      <div className="w-20 sm:w-24 h-1 bg-primary mx-auto rounded-full"></div>
    </motion.div>
  );
}

export default SectionHeader;
