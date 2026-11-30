'use client'
import SectionHeading from "@/components/share/SectionHeading";
import MemberCard from "./MemberCard";
import Link from "next/link";
import { members } from "../constants";
import { useState } from "react";

export const years = Array.from(new Set(members.map((a) => a.year))).sort();

function MemberGraduationYear() {

 const [year, setYear] = useState(years[0] ?? "");
  const batch = members.filter((a) => a.year === year);
  return (
    <section className="bg-secondary py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="By graduation year"
          title="Explore Alumni by Year"
        />
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {years.map((y) => (
            <button
              key={y}
              onClick={() => setYear(y)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${y === year ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary"}`}
            >
              {y}
            </button>
          ))}
        </div>
        <p className="mb-6 text-center text-muted-foreground">
          {batch.length} alumni in the {year} batch ·{" "}
          <Link
            href="/batches/$year"
            className="font-semibold text-primary hover:underline"
          >
            See batch page
          </Link>
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {batch.map((a) => (
            <MemberCard key={a.id} member={a} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default MemberGraduationYear;
