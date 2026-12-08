"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";

function LastCTA() {
  const reduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.15,
        delayChildren: reduceMotion ? 0 : 0.1,
      },
    },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.7, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="mx-auto max-w-4xl px-4 py-24 text-center"
    >
      <motion.h2
        variants={fadeUp}
        className="font-display text-3xl font-bold   md:text-5xl"
      >
        You Were Once a Student. You Will Always Be Part of PHS ANDEK.
      </motion.h2>

      <motion.div
        variants={fadeUp}
        className="mt-8 flex flex-wrap justify-center gap-3"
      >
        <motion.div
          whileHover={reduceMotion ? undefined : { scale: 1.05 }}
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        >
          <Button asChild size="lg">
            <Link href="/auth/register">Register as an Alumnus</Link>
          </Button>
        </motion.div>
        <motion.div
          whileHover={reduceMotion ? undefined : { scale: 1.05 }}
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        >
          <Button asChild size="lg" variant="outline">
            <Link href="/alumni">Find Your Classmates</Link>
          </Button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

export default LastCTA;