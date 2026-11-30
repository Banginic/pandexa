"use client";

import { cn } from "@/lib/utils";
import { Quote, Star } from "lucide-react";
import Image from "next/image";
import { CSSProperties } from "react";
import { TestimonialType } from "../types";

interface PropsType {
  testimonials: TestimonialType[];
  /** Seconds each testimonial takes to scroll past. Higher = slower. */
  secondsPerCard?: number;
  /** Kept optional so existing parent code doesn't break. No longer used. */
  index?: number;
  setIndex?: (...args: any[]) => void;
  interval?: number;
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "size-4",
            i < rating
              ? "fill-[color:var(--gold-deep)] text-[color:var(--gold-deep)]"
              : "text-muted-foreground/40",
          )}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: TestimonialType }) {
  return (
    <figure className="relative flex h-full w-[85vw] max-w-[26rem] shrink-0 flex-col overflow-hidden rounded-3xl border border-ring/20 bg-card p-7 shadow-md md:w-[26rem] md:p-8">
      <Quote
        aria-hidden
        className="pointer-events-none absolute -right-3 -top-3 size-24 rotate-180 text-primary/10"
      />

      <Stars rating={t.rating} />

      <blockquote className="mt-5 flex-1 font-serif text-lg italic leading-relaxed text-[color:var(--charcoal)]">
        {t.body}
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3">
        <div className="relative size-12 shrink-0 overflow-hidden rounded-full ring-2 ring-primary/30 ring-offset-2 ring-offset-card">
          <Image
            src={t.photo}
            alt={t.name}
            fill
            sizes="48px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <div className="truncate font-semibold text-[color:var(--gold-deep)]">
            {t.name}
          </div>
          <div className="truncate text-sm text-muted-foreground">
            {t.profession}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}

function TestimonialGrid({ testimonials, secondsPerCard = 8 }: PropsType) {
  if (!testimonials.length) return null;

  const duration = Math.max(testimonials.length * secondsPerCard, 20);

  return (
    <div className="mt-16">
      <style>{`
        @keyframes testimonial-marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .testimonial-track {
          animation: testimonial-marquee var(--marquee-duration) linear infinite;
          will-change: transform;
        }
        .testimonial-viewport:hover .testimonial-track,
        .testimonial-viewport:focus-within .testimonial-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .testimonial-track { animation: none; }
          .testimonial-viewport { overflow-x: auto; }
        }
      `}</style>

      <div
        className="testimonial-viewport overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        role="region"
        aria-label="Testimonials"
      >
        <div
          className="testimonial-track flex w-max"
          style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
        >
          {/* Two identical groups: moving -50% lands exactly on the 2nd copy, so the loop is seamless */}
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-stretch gap-6 pr-6"
            >
              {testimonials.map((t) => (
                <li key={`${copy}-${t.id}`} className="flex">
                  <TestimonialCard t={t} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TestimonialGrid;