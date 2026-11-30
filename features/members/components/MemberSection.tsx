import SectionHeading from "@/components/share/SectionHeading";
import { members } from "../constants";
import MemberCard from "./MemberCard";

function MemberSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeading
        eyebrow="Featured"
        title="Featured Alumni"
        subtitle="Former students who carry the PHS ANDEK spirit."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {members
          .filter((a) => a.featured)
          .slice(0, 4)
          .map((a) => (
            <MemberCard key={a.id} member={a} />
          ))}
      </div>
    </section>
  );
}

export default MemberSection;
