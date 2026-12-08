import MemberProjectPage from "@/features/projects/components/member/MemberProjectPage";

async function page({
  searchParams,
}: {
  searchParams: Promise<{ limit: number; page: number; isActive: string }>;
}) {
  const queries = await searchParams;
  const params = {
    page: queries.page ?? 1,
    limit: queries.limit ?? 10,
    isActive: queries.isActive ?? "",
  };
  return (
    <div>
      <MemberProjectPage params={params} />
    </div>
  );
}

export default page;
