import AdminProjectPage from "@/features/projects/components/admin/AdminProjectPage";

async function page({
  searchParams,
}: {
  searchParams: Promise<{ limit: number; page: number; projectId: string }>;
}) {
  const queries = await searchParams;
  const params = {
    page: queries.page ?? 1,
    limit: queries.limit ?? 10,
    projectId: queries.projectId ?? "",
  };
  return (
    <div>
      <AdminProjectPage params={params} />
    </div>
  );
}

export default page;
