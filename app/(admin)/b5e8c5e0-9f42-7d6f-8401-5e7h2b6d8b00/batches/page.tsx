import AdminBatchPage from "@/features/batches/components/admin/AdminBatchPage";
import { BatchSearchParamsSchemaType } from "@/features/batches/schemas/batchSchema";

async function page({
  searchParams,
}: {
  searchParams: Promise<BatchSearchParamsSchemaType>;
}) {
  const queries = await searchParams;
  const params = {
    page: queries.page ?? 1,
    limit: queries.limit ?? 20,
  };
  return <AdminBatchPage params={params} />;
}

export default page;
