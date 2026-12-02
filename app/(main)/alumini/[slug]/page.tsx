import PageHeading from "@/components/share/PageHeading";
import { getServerMember } from "@/features/members/actions/getServerMember";
import MemberDetailsPage from "@/features/members/components/MemberDetailsPage";
import { generateMemberMetadata } from "@/features/members/metadata/generateMemberMetadata";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const paramsId = await params;
  const data = await getServerMember(paramsId.slug);

  if (!data || !data.data) {
    return {
      title: "Member Not Found - PANDEXA",
      description: "This Member data could not be found.",
    };
  }

  return generateMemberMetadata(data?.data[0]);
}

async function page({ params }: { params: Promise<{ slug: string }> }) {
  const paramsId = await params;
  const data = await getServerMember(paramsId.slug);

  if (!data || !data.data || data.data.length === 0) {
    notFound();
  }
  return (
    <div className="py-16 mx-auto max-w-7xl px-4 lg:px-6">
      <section className="sr-only">
        <PageHeading title={data?.data[0].name} />
      </section>
      <MemberDetailsPage members={data} />
    </div>
  );
}

export default page;
