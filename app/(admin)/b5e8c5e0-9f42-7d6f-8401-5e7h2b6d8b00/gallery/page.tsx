import AdminGalleryPage from "@/features/gallery/components/admin/AdminGalleryPage";

async function page({
  searchParams,
}: {
  searchParams: Promise<{ limit: number; page: number }>;
}) {
  const queries = await searchParams;
  const params = {
    page: queries.page ?? 1,
    limit: queries.limit ?? 10,
  };
  return (
    <div>
      <AdminGalleryPage params={params} />
    </div>
  );
}

export default page;
