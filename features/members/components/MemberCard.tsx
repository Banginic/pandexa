import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { MemberType } from "../types";
import { fullName } from "@/lib/fullName";

export function Monogram({
  a,
  size = "md",
}: {
  a: MemberType;
  size?: "md" | "lg";
}) {
  const cls = size === "lg" ? "h-32 w-32 text-4xl" : "h-20 w-20 text-2xl";
  return (
    <div
      className={`${cls} flex shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary to-primary-glow font-display text-primary-foreground ring-4 ring-accent/40`}
    >
      {a.firstName[0]}
      {a.lastName[0]}
    </div>
  );
}

function MemberCard({ member }: { member: MemberType }) {
  return (
    <div className="group flex flex-col items-center rounded-2xl border bg-card p-6 text-center shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]">
      <Monogram a={member} />
      <h3 className="mt-4 font-display text-lg font-semibold">
        {fullName(member)}
      </h3>
      <p className="text-sm italic text-muted-foreground">
        “{member.nickname}”
      </p>
      <p className="mt-1 text-sm font-medium text-primary">
        Class of {member.year}
      </p>
      {member.posts.length > 0 && (
        <div className="mt-2 flex flex-wrap justify-center gap-1">
          {member.posts.map((p) => (
            <Badge
              key={p}
              variant="secondary"
              className="bg-accent/20 text-accent-foreground"
            >
              {p}
            </Badge>
          ))}
        </div>
      )}
      <Link
        href="/alumni/$id"

        className="mt-4 text-sm font-semibold text-primary underline-offset-4 hover:underline"
      >
        View Profile →
      </Link>
    </div>
  );
}

export default MemberCard;
