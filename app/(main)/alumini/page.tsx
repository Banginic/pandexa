import PageHeading from "@/components/share/PageHeading";
import { getServerMembers } from "@/features/members/actions/getServerMembers";
import ClientMemberPage from "@/features/members/components/ClientMemberPage";
import { MemberSearchParamsSchemaType } from "@/features/members/schemas/memberSchema";

async function page({
  searchParams,
}: {
  searchParams: Promise<MemberSearchParamsSchemaType>;
}) {
  const queries = await searchParams;
  const params = {
    page: queries.page ?? 1,
    limit: queries.limit ?? 24,
    query: queries.query ?? "",
    batchId: queries.batchId ?? "",
    gender: queries.gender ?? "",
    postId: queries.postId ?? "",
  };

  const data = await getServerMembers(params);
  
  return (
    <div className="min-h-screen py-16 lg:py-20 px-4 max-w-7xl mx-auto">
      <PageHeading title="EX Students" />

      <ClientMemberPage members={data} />
    </div>
  );
}

export default page;
