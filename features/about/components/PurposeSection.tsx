"use client";

import SectionHeading from "@/components/share/SectionHeading";
import { Card } from "@/components/ui/card";
import { Hammer, Megaphone, Users } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const purposes = [
  {
    icon: Users,
    t: "Reconnect",
    d: "Bring together former students across different generations.",
  },
  {
    icon: Megaphone,
    t: "Promote",
    d: "Publicise PHS ANDEK and celebrate its history and achievements.",
  },
  {
    icon: Hammer,
    t: "Develop",
    d: "Unite alumni to support infrastructure and better learning conditions.",
  },
];

function PurposeSection() {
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

  const cardVariant: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading
        eyebrow="Our purpose"
        title="One School. Many Generations. One United Alumni Family."
      />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-6 md:grid-cols-3 mt-12"
      >
        {purposes.map(({ icon: I, t, d }) => (
          <motion.div
            key={t}
            variants={cardVariant}
            whileHover={reduceMotion ? undefined : { y: -8 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group h-full"
          >
            <Card className="h-full rounded-2xl border bg-card p-8 transition-shadow duration-300 group-hover:shadow-xl">
              <motion.div
                whileHover={
                  reduceMotion ? undefined : { rotate: -8, scale: 1.1 }
                }
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/25 text-primary"
              >
                <I />
              </motion.div>
              <h3 className="mt-5 font-display text-2xl font-medium">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>
      
    </section>
  );
}

export default PurposeSection;