"use client";

import { useEffect, useState } from "react";
import TestimonailGrid from "./TestimonailGrid";

import { TestimonialType } from "../types";

export default function Testimonials({
  testimonials,
}: {
  testimonials: TestimonialType[];
}) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(
      () => setIndex((i) => (i + 1) % testimonials.length),
      6000,
    );
    return () => clearInterval(t);
  }, [testimonials.length]);

  return (
    <TestimonailGrid
      index={index}
      setIndex={setIndex}
      testimonials={testimonials}
    />
  );
}
