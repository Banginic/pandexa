"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { projectDetails } from "@/constants/project-details";

/**
 * Coming Soon page
 * Uses only your existing theme tokens (bg-background, text-foreground,
 * text-muted-foreground, primary, border, card) so it follows whatever
 * light/dark theme and brand colours the project already defines.
 *
 * Drop this at: app/page.tsx (or app/coming-soon/page.tsx)
 */

// ---- Edit these ----------------------------------------------------------
const CONFIG = {
  brand: projectDetails.projectName,
  title: "Something new is on its way",
  description:
    "We're putting the finishing touches on our new website. Check back soon.",
  // Set to null to hide the countdown
  launchDate: "2027-01-15T09:00:00" as string | null,
  contactLabel: "Contact us",
  contactHref: "banginic.007@gmail.com",
  labels: { days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds" },
  launchedText: "We're launching any moment now.",
};
// --------------------------------------------------------------------------

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

function getTimeLeft(target: string): TimeLeft | null {
  const diff = new Date(target).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) return null;
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function Countdown({ target }: { target: string }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null | undefined>(undefined);

  useEffect(() => {
    setTimeLeft(getTimeLeft(target));
    const id = setInterval(() => setTimeLeft(getTimeLeft(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  // Avoid hydration mismatch: render nothing until mounted
  if (timeLeft === undefined) return <div className="h-24" aria-hidden />;

  if (timeLeft === null) {
    return <p className="text-lg text-muted-foreground">{CONFIG.launchedText}</p>;
  }

  const items = [
    { value: timeLeft.days, label: CONFIG.labels.days },
    { value: timeLeft.hours, label: CONFIG.labels.hours },
    { value: timeLeft.minutes, label: CONFIG.labels.minutes },
    { value: timeLeft.seconds, label: CONFIG.labels.seconds },
  ];

  return (
    <div
      className="grid grid-cols-4 gap-2 sm:gap-4"
      role="timer"
      aria-label="Time remaining until launch"
    >
      {items.map(({ value, label }) => (
        <div
          key={label}
          className="flex min-w-0 flex-col items-center rounded-lg border bg-card px-2 py-4 text-card-foreground sm:px-6 sm:py-5"
        >
          <span className="text-3xl font-semibold tabular-nums sm:text-5xl">
            {String(value).padStart(2, "0")}
          </span>
          <span className="mt-1 text-xs text-muted-foreground sm:text-sm">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function ComingSoonPage() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 py-16 text-foreground">
      {/* Soft glow built from the primary token, so it follows your brand colour */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
      />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-8 text-center"
      >
        <span className="text-lg font-semibold tracking-tight">{CONFIG.brand}</span>

        <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl">
          {CONFIG.title}
        </h1>

        <p className="max-w-md text-pretty text-base text-muted-foreground sm:text-lg">
          {CONFIG.description}
        </p>

        {CONFIG.launchDate && <Countdown target={CONFIG.launchDate} />}

        <Button asChild size="lg">
          <a href={CONFIG.contactHref}>{CONFIG.contactLabel}</a>
        </Button>
      </motion.div>
    </div>
  );
}