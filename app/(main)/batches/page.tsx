
export const revalidate = 86400
import BatchPage from "@/features/batches/components/BatchPage";
import { BatchMetadata } from "@/features/batches/metadata/batchMetadata";
import { BatchSearchParamsSchemaType } from "@/features/batches/schemas/batchSchema";

export const metadata = BatchMetadata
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
  return <BatchPage params={params} />;
}

export default page;
