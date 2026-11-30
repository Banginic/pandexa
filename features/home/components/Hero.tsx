"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { HeroSection } from "./HeroBackground";
import { HeroIllustration } from "./HeroIllustration";

export default function Hero() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const item: Variants = {
    hidden: {
      opacity: 0,
      y: reduce ? 0 : 28,
      filter: reduce ? "blur(0px)" : "blur(8px)",
    },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <HeroSection>
      <section className="mx-auto grid min-h-svh max-w-7xl  gap-10 px-4 py-12 2xl:mt-24 sm:px-8 lg:grid-cols-2 lg:gap-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto mt-12 max-w-3xl lg:mx-0  2xl:max-w-5xl"
        >
          <h1 className="font-display text-center text-[2.5rem] font-semibold leading-[1.05] tracking-tight lg:text-left lg:text-[3.5rem] 2xl:text-[4rem]">
            <motion.span variants={item} className="block">
              Vote securely.
            </motion.span>
            <motion.strong
              variants={item}
              className="block bg-linear-to-r from-foreground via-accent to-foreground bg-clip-text font-semibold text-transparent"
            >
              Anywhere,
            </motion.strong>
            <motion.span variants={item} className="block">
              Anytime.
            </motion.span>
          </h1>

          <motion.p
            variants={item}
            className="subtitle mx-auto mt-5 max-w-xl text-center leading-relaxed text-muted-foreground lg:mx-0 lg:text-left"
          >
            Ballota lets you organize and take part in online elections that are
            transparent, secure and simple, with live results.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex justify-center gap-4 lg:justify-start"
          >
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.05 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
            >
              <Button asChild size="lg">
                <Link href="/elections">Elections</Link>
              </Button>
            </motion.div>
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.05 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
            >
              <Button asChild variant="outline" size="lg">
                <Link href="/contact-us">Contact us</Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: reduce ? 1 : 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-md lg:max-w-none"
        >
          <HeroIllustration className="h-auto w-full" />
        </motion.div>
      </section>
    </HeroSection>
  );
}