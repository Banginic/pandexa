"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { HeroSection } from "./HeroBackground";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const heroImages = ["/hero/hero1.png", "/hero/hero2.png", "/hero/hero3.png"];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % heroImages.length),
      5000,
    );
    return () => clearInterval(id);
  }, []);

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.15,
        delayChildren: reduceMotion ? 0 : 0.2,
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
    <HeroSection>
      <motion.section
        initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.8, ease: "easeOut" }}
        className="relative isolate flex min-h-[85vh] items-center overflow-hidden border rounded-4xl bg-muted/20 backdrop-blur-2xl"
      >
        {/* Background image slider with slow zoom */}
        <motion.div
          className="absolute inset-0 -z-10"
          initial={{ scale: 1 }}
          animate={{ scale: reduceMotion ? 1 : 1.08 }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity,
            repeatType: "reverse",
          }}
        >
          <div className="bg-linear-to-b from-black/30 via-black/50 to-black/80 absolute inset-0" />
          {heroImages.map((src, i) => (
            <motion.div
              key={src}
              className="absolute inset-0 -z-10"
              initial={false}
              animate={{ opacity: i === index ? 1 : 0 }}
              transition={{
                duration: reduceMotion ? 0 : 1.2,
                ease: "easeInOut",
              }}
              aria-hidden={i !== index}
            >
              <Image
                src={src}
                alt="PHS ANDEK campus in the Ngie hills"
                width={1920}
                height={1088}
                fetchPriority={i === 0 ? "high" : "auto"}
                className="h-full w-full object-cover"
              />
            </motion.div>
          ))}
        </motion.div>

        <div className="absolute inset-0 -z-10 " />

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-7xl px-4 py-24 text-primary-foreground"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-semibold uppercase tracking-[0.25em] text-accent text-center"
          >
            Presbyterian High School Andek-Ngie
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-4 max-w-3xl font-display text-white text-4xl text-center font-bold leading-tight md:text-6xl"
          >
            Welcome to the PHS ANDEK Alumni Community.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl mx-auto text-white/80 text-[1.0rem] text-center "
          >
            Whatever year you left the hills of Andek, you are still part of
            this family. Reconnect with classmates, celebrate our heritage and
            help build a better school for the students who come after us.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex justify-center flex-wrap gap-3"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button asChild size="lg" variant="default">
                <Link href="/auth/register">Join the Alumni Community</Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button asChild size="lg" variant="secondary">
                <Link href="/alumni">Explore Our Alumni</Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.section>
    </HeroSection>
  );
}
