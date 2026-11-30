"use client";

import { Button } from "@/components/ui/button";
import {
  BookOpen,
  FlaskConical,
  Monitor,
  Droplets,
  Trophy,
  Armchair,
  School,
} from "lucide-react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const areas = [
  { i: School, t: "Classrooms" },
  { i: BookOpen, t: "Library" },
  { i: FlaskConical, t: "Laboratory" },
  { i: Armchair, t: "Furniture" },
  { i: Monitor, t: "ICT" },
  { i: Droplets, t: "Water & sanitation" },
  { i: Trophy, t: "Sports" },
];

function SupportSection() {
  const reduceMotion = useReducedMotion();

  const headingContainer: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.15 },
    },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.6, ease: "easeOut" },
    },
  };

  const gridContainer: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.08,
        delayChildren: reduceMotion ? 0 : 0.1,
      },
    },
  };

  const tile: Variants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 20,
      scale: reduceMotion ? 1 : 0.9,
    },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: reduceMotion ? 0 : 0.45, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduceMotion ? 0 : 0.6 }}
      className="relative isolate overflow-hidden py-20 text-primary-foreground rounded-4xl"
    >
      <div className="absolute inset-0 -z-10 bg-primary/90" />
      <div className="mx-auto max-w-7xl px-4">
        <motion.div
          variants={headingContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-semibold uppercase text-center tracking-[0.2em] text-accent"
          >
            Infrastructure development
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-3 max-w-3xl mx-auto text-center font-display text-3xl font-bold md:text-5xl"
          >
            Together, We Can Give Back to the School That Helped Shape Our
            Future.
          </motion.h2>
        </motion.div>

        <motion.div
          variants={gridContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7"
        >
          {areas.map(({ i: I, t }) => (
            <motion.div
              key={t}
              variants={tile}
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -6, backgroundColor: "rgba(255,255,255,0.12)" }
              }
              className="group rounded-xl border border-primary-foreground/20 bg-primary-foreground/5 p-4 text-center"
            >
              <motion.div
                whileHover={reduceMotion ? undefined : { scale: 1.2, rotate: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                <I className="mx-auto text-accent" />
              </motion.div>
              <div className="mt-2 text-sm">{t}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="flex items-center justify-center"
        >
          <motion.div
            whileHover={reduceMotion ? undefined : { scale: 1.05 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            className="mt-10"
          >
            <Button asChild size="lg" variant="default">
              <Link href="/support">Support Our School</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default SupportSection;