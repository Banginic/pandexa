import Image from "next/image";
import { MemberType } from "../types";
import Link from "next/link";
import { place_holder_image } from "@/assets/photos";

interface MemberCardProps {
  member: MemberType;
}

export default function MemberCard({ member }: MemberCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl border bg-card text-card-foreground">
      {/* Cover */}
      <div className="relative h-24 bg-muted">
        {member.coverPhototUrl && (
          <Image
            src={member.coverPhototUrl}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover "
          />
        )}
      </div>

      <div className="px-4 pb-4">
        {/* Profile photo overlapping the cover */}
        <Link title="See profile" href={`/alumini/${member.slug}`}>
          <div className="relative -mt-10 size-20 overflow-hidden rounded-full border-4 border-card bg-muted">
            <Image
              src={member.profilePhotoUrl ?? place_holder_image}
              alt={member.name}
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>
        </Link>

        <h3 className="mt-3 truncate text-base font-semibold">{member.name}</h3>
        {member.nickname && (
          <p className="truncate text-sm text-muted-foreground">
            &ldquo;{member.nickname}&rdquo;
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
            {member.postName}
          </span>
          <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
            {member.batchName}
          </span>
        </div>
      </div>
    </article>
  );
}
