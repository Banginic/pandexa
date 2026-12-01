"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface PropsType {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: PropsType) {
  const reduceMotion = useReducedMotion();
  const isCenter = align === "center";

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.6, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={cn(
        "mx-auto max-w-3xl px-2",
        isCenter ? "text-center" : "mx-0 text-left",
        className,
      )}
    >
      {eyebrow && (
        <motion.span
          variants={item}
          className="mb-4 inline-flex items-center gap-2 rounded-full border bg-accent/40 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground backdrop-blur"
        >
          {eyebrow}
        </motion.span>
      )}

      <motion.h2
        variants={item}
        className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground md:text-5xl"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={item}
          className="mt-2 mb-12 text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}

export default SectionHeading;
